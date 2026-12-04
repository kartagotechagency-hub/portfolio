import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

type SqlClient = NeonQueryFunction<false, false>;

let cachedUrl: string | null | undefined;
let schemaReadyPromise: Promise<void> | null = null;

function getDatabaseUrl(): string | null {
  if (cachedUrl !== undefined) return cachedUrl;
  cachedUrl =
    process.env.DATABASE_URL ||
    process.env.STORAGE_DATABASE_URL ||
    process.env.STORAGE_POSTGRES_URL ||
    process.env.STORAGE_URL ||
    null;
  return cachedUrl;
}

export function getSql(): SqlClient | null {
  const url = getDatabaseUrl();
  if (!url) return null;
  return neon(url);
}

/**
 * Ensures Postgres tables exist on first use per cold start.
 */
async function ensureSchema(sql: SqlClient): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS kartagodoc_leads (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          use_case TEXT,
          locale TEXT NOT NULL DEFAULT 'en',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS contact_inquiries (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          company TEXT,
          service TEXT NOT NULL,
          budget TEXT,
          description TEXT NOT NULL,
          locale TEXT NOT NULL DEFAULT 'en',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

export async function saveKartagoDocLead(input: {
  name: string;
  email: string;
  useCase?: string;
  locale?: string;
}): Promise<{ saved: boolean; totalDownloads: number | null }> {
  const sql = getSql();
  if (!sql) return { saved: false, totalDownloads: null };

  await ensureSchema(sql);
  await sql`
    INSERT INTO kartagodoc_leads (name, email, use_case, locale)
    VALUES (${input.name}, ${input.email}, ${input.useCase || null}, ${input.locale || "en"})
  `;
  const rows = await sql`SELECT COUNT(*)::int AS count FROM kartagodoc_leads`;
  const count = typeof rows[0]?.count === "number" ? rows[0].count : Number(rows[0]?.count ?? 0);
  return { saved: true, totalDownloads: count };
}

export async function saveContactInquiry(input: {
  name: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  description: string;
  locale?: string;
}): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  await ensureSchema(sql);
  await sql`
    INSERT INTO contact_inquiries (name, email, company, service, budget, description, locale)
    VALUES (
      ${input.name},
      ${input.email},
      ${input.company || null},
      ${input.service},
      ${input.budget || null},
      ${input.description},
      ${input.locale || "en"}
    )
  `;
  return true;
}

export async function getKartagoDocDownloadCount(): Promise<number> {
  const sql = getSql();
  if (!sql) return 0;

  try {
    await ensureSchema(sql);
    const rows = await sql`SELECT COUNT(*)::int AS count FROM kartagodoc_leads`;
    return typeof rows[0]?.count === "number" ? rows[0].count : Number(rows[0]?.count ?? 0);
  } catch (err) {
    console.error("[DB] Failed to read KartagoDoc download count:", err);
    return 0;
  }
}

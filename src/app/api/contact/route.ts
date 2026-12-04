import { NextResponse } from "next/server";
import { saveContactInquiry, saveKartagoDocLead } from "@/lib/db";

interface ContactPayload {
  type?: "contact" | "kartagodoc";
  locale?: string;
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  description?: string;
  useCase?: string;
  /** Honeypot: real visitors never see or fill this field. */
  website?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Best-effort, per-instance limiter. Use an edge/WAF limit for hard guarantees. */
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    hits.forEach((v, k) => {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    });
  }
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;
    const isKartagoDoc = body.type === "kartagodoc";
    const locale = body.locale === "fr" ? "fr" : "en";

    // Honeypot tripped: pretend success so bots learn nothing.
    if (body.website && body.website.trim()) {
      return NextResponse.json({
        ok: true,
        mode: "email",
        ...(isKartagoDoc ? { downloadUrl: "/downloads/KartagoDoc-AI-KartagoTech.zip" } : {}),
      });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const useCase = clean(body.useCase, 200);
    const company = clean(body.company, 160) || "N/A";
    const service = clean(body.service, 160);
    const budget = clean(body.budget, 80) || "Not specified";
    const description =
      typeof body.description === "string"
        ? body.description.trim().slice(0, 5000)
        : "";

    if (isKartagoDoc) {
      if (!name || !email) {
        return NextResponse.json(
          { ok: false, error: "Please complete all required fields." },
          { status: 400 }
        );
      }
    } else if (!name || !email || !service || description.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // 1. Persist to Neon Postgres if configured
    let savedToDb = false;
    let totalDownloads: number | null = null;
    try {
      if (isKartagoDoc) {
        const res = await saveKartagoDocLead({ name, email, useCase, locale });
        savedToDb = res.saved;
        totalDownloads = res.totalDownloads;
      } else {
        savedToDb = await saveContactInquiry({
          name,
          email,
          company: company === "N/A" ? undefined : company,
          service,
          budget: budget === "Not specified" ? undefined : budget,
          description,
          locale,
        });
      }
    } catch (dbErr) {
      console.error("[Contact API] Database insert failed:", dbErr);
    }

    // 2. Send email notification via Resend if configured
    const resendApiKey = process.env.RESEND_API_KEY;
    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL || "kartagotechagency@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "KartagoTech Website <onboarding@resend.dev>";

    const emailSubject = isKartagoDoc
      ? `[KartagoDoc AI Lead] ${name}${useCase ? ` — ${useCase}` : ""}`
      : `[KartagoTech Inquiry] ${service} — ${name}`;

    const emailText = isKartagoDoc
      ? [
          `Source: KartagoDoc AI Free Download (${locale.toUpperCase()})`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Use Case: ${useCase || "Not specified"}`,
        ].join("\n")
      : [
          `Locale: ${locale.toUpperCase()}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company}`,
          `Service: ${service}`,
          `Budget: ${budget}`,
          "",
          "Description:",
          description,
        ].join("\n");

    let emailSent = false;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: email,
          subject: emailSubject,
          text: emailText,
        }),
      });

      if (!resendRes.ok) {
        console.error("[Contact API] Resend delivery failed:", await resendRes.text());
        if (!savedToDb) {
          return NextResponse.json(
            { ok: false, error: "Email delivery service failed." },
            { status: 502 }
          );
        }
      } else {
        emailSent = true;
      }
    }

    // Never report success in production if neither DB nor Resend captured the submission.
    if (!savedToDb && !emailSent && process.env.NODE_ENV === "production") {
      console.error("[Contact API] Neither DB nor Resend captured inquiry.");
      return NextResponse.json(
        { ok: false, error: "Contact service is temporarily unavailable. Please email us directly." },
        { status: 503 }
      );
    }

    if (!savedToDb && !emailSent) {
      console.info("[KartagoTech Inquiry - Dev Fallback]", {
        timestamp: new Date().toISOString(),
        type: isKartagoDoc ? "kartagodoc" : "contact",
        recipient,
        name,
        email,
        ...(isKartagoDoc ? { useCase } : { company, service, budget, description }),
      });
    }

    return NextResponse.json({
      ok: true,
      mode: emailSent ? "email" : "development_fallback",
      ...(isKartagoDoc
        ? {
            downloadUrl: "/downloads/KartagoDoc-AI-KartagoTech.zip",
            ...(typeof totalDownloads === "number" ? { totalDownloads } : {}),
          }
        : {}),
    });
  } catch (error) {
    console.error("[Contact API] Unexpected error:", error);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

import { NextResponse } from "next/server";
import { getKartagoDocDownloadCount } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const count = await getKartagoDocDownloadCount();
  return NextResponse.json(
    { count },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

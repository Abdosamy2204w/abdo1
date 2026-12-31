import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

  const status = supabaseConfigured ? "ok" : "degraded";

  return NextResponse.json(
    {
      status,
      service: "virtual-labs-platform",
      checks: {
        application: "running",
        supabaseConfiguration: supabaseConfigured
          ? "configured"
          : "missing_environment",
      },
      timestamp: new Date().toISOString(),
    },
    {
      status: supabaseConfigured ? 200 : 503,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

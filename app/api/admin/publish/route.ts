import { NextRequest, NextResponse } from "next/server";
import { isAdminKeyValid, publishDraftContent } from "@/lib/content";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(req: NextRequest) {
  if (!isAdminKeyValid(req.headers.get("x-admin-key"))) return unauthorized();
  await publishDraftContent();
  return NextResponse.json({ ok: true });
}

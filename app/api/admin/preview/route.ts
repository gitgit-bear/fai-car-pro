import { NextRequest, NextResponse } from "next/server";
import { draftMode } from "next/headers";
import { isAdminKeyValid } from "@/lib/content";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(req: NextRequest) {
  if (!isAdminKeyValid(req.headers.get("x-admin-key"))) return unauthorized();
  const body = (await req.json()) as { action?: "enable" | "disable" };
  const dm = await draftMode();
  if (body.action === "disable") {
    dm.disable();
    return NextResponse.json({ ok: true, preview: false });
  }
  dm.enable();
  return NextResponse.json({ ok: true, preview: true });
}

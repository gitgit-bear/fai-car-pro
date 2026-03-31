import { NextRequest, NextResponse } from "next/server";
import { isAdminKeyValid, readSiteContent, writeSiteContent } from "@/lib/content";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET(req: NextRequest) {
  if (!isAdminKeyValid(req.headers.get("x-admin-key"))) return unauthorized();
  const content = await readSiteContent("draft");
  return NextResponse.json(content);
}

export async function PUT(req: NextRequest) {
  if (!isAdminKeyValid(req.headers.get("x-admin-key"))) return unauthorized();
  const body = await req.json();
  await writeSiteContent(body, "draft");
  return NextResponse.json({ ok: true });
}

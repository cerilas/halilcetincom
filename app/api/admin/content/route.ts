import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthed } from "@/lib/auth";
import { getContent, getInquiries, saveContent } from "@/lib/content";
import { type SiteId } from "@/lib/sites";
import type { SiteContent } from "@/lib/types";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  if (!(await isAdminAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const cookieStore = await cookies();
  const site = (searchParams.get("site") || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;
  const locale = searchParams.get("locale") || "tr";
  
  const [content, inquiries] = await Promise.all([
    getContent(locale, site),
    getInquiries(site)
  ]);
  return NextResponse.json({ content, inquiries, site });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const cookieStore = await cookies();
  const site = (searchParams.get("site") || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;
  const locale = searchParams.get("locale") || "tr";
  
  const content = (await request.json()) as SiteContent;
  if (!content?.clinic?.name) {
    return NextResponse.json({ error: "Geçersiz içerik" }, { status: 400 });
  }
  await saveContent(content, locale, site);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true, site });
}

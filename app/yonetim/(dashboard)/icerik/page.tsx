import { cookies } from "next/headers";
import { getContent, getInquiries } from "@/lib/content";
import { type SiteId, SITES } from "@/lib/sites";
import { AdminDesk } from "@/components/admin/admin-desk";

export const dynamic = "force-dynamic";

export default async function IcerikPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const site = (params.site || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;

  let content: any = null;
  let inquiries: any[] = [];

  try {
    const [fetchedContent, fetchedInquiries] = await Promise.all([
      getContent("tr", site),
      getInquiries(site)
    ]);
    content = fetchedContent;
    inquiries = fetchedInquiries;
  } catch (err) {
    console.error("IcerikPage error loading content:", err);
    content = await getContent("tr", "halilcetin");
  }

  return (
    <div className="flex flex-col h-full">
      <AdminDesk initial={content} inquiries={inquiries} currentSite={site} />
    </div>
  );
}

import { getInquiries } from "@/lib/content";
import { type SiteId } from "@/lib/sites";
import { cookies } from "next/headers";
import { InboxView } from "./inbox-view";

export const dynamic = "force-dynamic";

export default async function MesajlarPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const site = (params.site || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;
  const inquiries = await getInquiries(site);
  
  return (
    <div className="flex flex-col h-full h-[calc(100vh-140px)]">
      <div className="mb-6">
        <h1 className="font-display text-3xl">Gelen Mesajlar</h1>
        <p className="text-muted mt-1 text-sm">
          İletişim formundan gelen hasta taleplerini buradan yönetebilirsiniz.
        </p>
      </div>
      
      <InboxView initialInquiries={inquiries} currentSite={site} />
    </div>
  );
}

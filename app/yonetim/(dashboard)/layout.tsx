import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SITES, type SiteId } from "@/lib/sites";
import { DashboardShell } from "./dashboard-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (session?.value !== "authenticated") {
    redirect("/yonetim/login");
  }

  const currentSite = (cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;
  const siteConfig = SITES[currentSite] || SITES.halilcetin;

  return (
    <DashboardShell currentSite={currentSite} siteConfig={siteConfig}>
      {children}
    </DashboardShell>
  );
}

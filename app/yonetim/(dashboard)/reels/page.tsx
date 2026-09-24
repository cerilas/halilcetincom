import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { type SiteId } from "@/lib/sites";
import { ReelsView } from "./reels-view";

export const dynamic = "force-dynamic";

export default async function ReelsPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const site = (params.site || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;

  let reels: any[] = [];
  try {
    reels = await prisma.reel.findMany({
      where: { clinic: site },
      orderBy: { order: "asc" },
    });
  } catch (err) {
    console.error("ReelsPage load error:", err);
  }

  return (
    <div className="flex flex-col h-full">
      <ReelsView initialReels={reels} currentSite={site} />
    </div>
  );
}

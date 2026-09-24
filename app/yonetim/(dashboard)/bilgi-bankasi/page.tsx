import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { type SiteId, SITES } from "@/lib/sites";
import { CmsView } from "./cms-view";

export const dynamic = "force-dynamic";

export default async function BilgiBankasiPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  const params = await searchParams;
  const cookieStore = await cookies();
  const site = (params.site || cookieStore.get("admin_current_site")?.value || "halilcetin") as SiteId;

  let articles: any[] = [];
  try {
    if (site === "elifay") {
      articles = await prisma.article_ElifAy.findMany({
        orderBy: { publishedAt: "desc" },
      });
    } else {
      articles = await prisma.article.findMany({
        orderBy: { publishedAt: "desc" },
      });
    }
  } catch (err) {
    console.error("BilgiBankasiPage error:", err);
  }

  return (
    <div className="flex flex-col h-full h-[calc(100vh-140px)]">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <h1 className="font-display text-3xl">Bilgi Bankası (Makaleler)</h1>
          <span 
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold border"
            style={{ 
              backgroundColor: `${SITES[site]?.color || "#d8bb91"}15`, 
              color: SITES[site]?.color || "#d8bb91",
              borderColor: `${SITES[site]?.color || "#d8bb91"}30`
            }}
          >
            {SITES[site]?.shortName || "Klinik"}
          </span>
        </div>
        <p className="text-muted mt-1 text-sm">
          {SITES[site]?.name || "Klinik"} makalelerini ({articles.length} makale) buradan ekleyebilir, silebilir ve düzenleyebilirsiniz.
        </p>
      </div>
      
      <CmsView initialArticles={articles} currentSite={site} />
    </div>
  );
}

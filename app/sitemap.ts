import { promises as fs } from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import {
  getIndexedLocalesForArticle,
  shouldIndexArticle,
} from "@/lib/seo";
import { unstable_cache } from "next/cache";
import { localizedPath, siteUrl } from "@/lib/utils";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

const locales = ["tr", "en", "ar"] as const;

function buildSitemapAlternates(
  url: string,
  routePath: string,
  indexedLocales: readonly ("tr" | "en" | "ar")[] = locales
) {
  if (indexedLocales.length <= 1) return undefined;
  const languages: Record<string, string> = {};
  if (indexedLocales.includes("tr")) {
    languages["tr-TR"] = `${url}${localizedPath("tr", routePath)}`;
    languages["x-default"] = `${url}${localizedPath("tr", routePath)}`;
  }
  if (indexedLocales.includes("en")) {
    languages["en-US"] = `${url}${localizedPath("en", routePath)}`;
  }
  if (indexedLocales.includes("ar")) {
    languages["ar-SA"] = `${url}${localizedPath("ar", routePath)}`;
  }
  return { languages };
}

async function getContentLastModified(): Promise<Date> {
  try {
    const stat = await fs.stat(path.join(process.cwd(), "data", "content.tr.json"));
    return stat.mtime;
  } catch {
    return new Date("2026-12-08T11:00:00.000Z");
  }
}

const getCachedSitemapArticles = unstable_cache(
  async () =>
    prisma.article.findMany({
      select: { slug: true, updatedAt: true, coverImage: true, category: true },
    }),
  ["halilcetin-sitemap-articles"],
  { revalidate: 3600, tags: ["articles"] }
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = siteUrl();
  const contentMtime = await getContentLastModified();
  const sitemapEntries: MetadataRoute.Sitemap = [];

  const trContent = await getContent("tr");
  let articles: {
    slug: string;
    updatedAt: Date;
    coverImage: string | null;
    category: string;
  }[] = [];
  try {
    articles = await getCachedSitemapArticles();
  } catch {
    articles = [];
  }

  const coreRoutes: {
    path: string;
    priority: number;
    changeFrequency: "daily" | "weekly" | "monthly";
    images?: string[];
  }[] = [
    {
      path: "/",
      priority: 1.0,
      changeFrequency: "weekly",
      images: [
        `${url}/sac-ekim-uzmani-halil-cetin-portre.jpg`,
        `${url}/halil-cetin-yeni-upd.jpeg`,
        `${url}/before222.webp`,
      ],
    },
    {
      path: "/tedaviler",
      priority: 0.95,
      changeFrequency: "weekly",
    },
    {
      path: "/sac-ekimi-fiyatlari",
      priority: 0.95,
      changeFrequency: "weekly",
    },
    {
      path: "/hizmet-bolgeleri",
      priority: 0.95,
      changeFrequency: "weekly",
    },
    {
      path: "/halil-cetin-kimdir",
      priority: 0.9,
      changeFrequency: "monthly",
      images: [
        `${url}/about/gaziantep-sac-ekim-uzmani-halil-cetin.png`,
        `${url}/about/en-iyi-sac-ekim-merkezi-gaziantep-vip.png`,
      ],
    },
    {
      path: "/surec",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/bilgi-bankasi",
      priority: 0.9,
      changeFrequency: "weekly",
    },
    {
      path: "/iletisim",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/randevu",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    { path: "/kvkk", priority: 0.3, changeFrequency: "monthly" },
    { path: "/gizlilik-politikasi", priority: 0.3, changeFrequency: "monthly" },
    { path: "/kullanim-kosullari", priority: 0.3, changeFrequency: "monthly" },
    { path: "/cerez-politikasi", priority: 0.3, changeFrequency: "monthly" },
    { path: "/yasal-uyari", priority: 0.3, changeFrequency: "monthly" },
  ];

  for (const locale of locales) {
    for (const route of coreRoutes) {
      sitemapEntries.push({
        url: `${url}${localizedPath(locale, route.path)}`,
        lastModified: contentMtime,
        changeFrequency: route.changeFrequency,
        priority:
          locale === "tr"
            ? route.priority
            : Math.max(0.2, Number((route.priority - 0.1).toFixed(2))),
        alternates: buildSitemapAlternates(url, route.path),
        ...(route.images ? { images: route.images } : {}),
      });
    }

    for (const t of trContent.treatments) {
      const tPath = `/tedaviler/${t.slug}`;
      sitemapEntries.push({
        url: `${url}${localizedPath(locale, tPath)}`,
        lastModified: contentMtime,
        changeFrequency: "weekly",
        priority: locale === "tr" ? 0.92 : 0.82,
        alternates: buildSitemapAlternates(url, tPath),
        ...(t.image ? { images: [`${url}${t.image}`] } : {}),
      });
    }

    for (const a of articles) {
      if (!shouldIndexArticle(a.slug, a.category, locale)) continue;

      const aPath = `/bilgi-bankasi/${a.slug}`;
      const indexedLocales = getIndexedLocalesForArticle(a.slug, a.category);
      const alternates = buildSitemapAlternates(url, aPath, indexedLocales);
      const isRegionalOrPillar =
        a.category === "Bölgesel SEO" ||
        a.category === "Bölgesel Rehber" ||
        a.category === "Maliyet ve Planlama" ||
        a.category === "Tedavi Yöntemleri";
      const basePriority = isRegionalOrPillar ? 0.88 : 0.78;

      sitemapEntries.push({
        url: `${url}${localizedPath(locale, aPath)}`,
        lastModified: a.updatedAt,
        changeFrequency: "monthly",
        priority:
          locale === "tr"
            ? basePriority
            : Number((basePriority - 0.1).toFixed(2)),
        ...(alternates ? { alternates } : {}),
        ...(a.coverImage
          ? {
              images: [
                a.coverImage.startsWith("http")
                  ? a.coverImage
                  : `${url}${a.coverImage.startsWith("/") ? a.coverImage : `/${a.coverImage}`}`,
              ],
            }
          : {}),
      });
    }
  }

  return sitemapEntries;
}

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SpecialistEeatCard } from "@/components/sections/specialist-eeat-card";
import {
  articleMedicalJsonLd,
  buildPageMetadata,
  CANONICAL_SEO_LOCATION_SLUGS,
  extractFaqsFromHtml,
  faqJsonLdFromItems,
  getIndexedLocalesForArticle,
  injectHeadingIdsAndExtractToc,
  JsonLd,
  MICRO_DISTRICT_REGIONAL_SLUGS,
  shouldIndexArticle,
} from "@/lib/seo";
import { localizedPath } from "@/lib/utils";
import { prisma } from "@/lib/db";
import { CtaSection } from "@/components/sections/cta-section";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;

  const article = await prisma.article.findUnique({
    where: { slug },
  });

  if (!article) return {};

  const title =
    lang === "en"
      ? article.metaTitleEn || article.titleEn || article.metaTitle || article.title
      : lang === "ar"
      ? article.metaTitleAr || article.titleAr || article.metaTitle || article.title
      : article.metaTitle || article.title;

  const description =
    (lang === "en"
      ? article.metaDescriptionEn || article.metaDescription
      : lang === "ar"
      ? article.metaDescriptionAr || article.metaDescription
      : article.metaDescription) || title;

  const rawKeywords =
    lang === "en"
      ? article.metaKeywordsEn || article.metaKeywords
      : lang === "ar"
      ? article.metaKeywordsAr || article.metaKeywords
      : article.metaKeywords;

  const coverAlt =
    lang === "en"
      ? article.coverImageAltEn || article.coverImageAlt
      : lang === "ar"
      ? article.coverImageAltAr || article.coverImageAlt
      : article.coverImageAlt;

  const indexedLocales = getIndexedLocalesForArticle(
    article.slug,
    article.category
  );
  const isIndexed = shouldIndexArticle(article.slug, article.category, lang);

  return buildPageMetadata({
    lang,
    path: `/bilgi-bankasi/${article.slug}`,
    title: title.replace(/\s*\|\s*Halil Çetin.*$/i, ""),
    description,
    keywords: rawKeywords
      ? rawKeywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean)
      : undefined,
    image: article.coverImage || "/sac-ekimi-bilgi-bankasi-gorsel.jpg",
    imageAlt: coverAlt || title,
    type: "article",
    publishedTime: article.publishedAt.toISOString(),
    modifiedTime: article.updatedAt.toISOString(),
    noIndex: !isIndexed,
    indexedLocales,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug, lang } = await params;
  const content = await getContent(lang);

  const article = await prisma.article.findUnique({
    where: { slug },
  });

  if (!article) notFound();

  const relatedArticles = await prisma.article.findMany({
    where: {
      slug: {
        notIn: [slug, ...MICRO_DISTRICT_REGIONAL_SLUGS],
      },
      category: article.category,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      titleEn: true,
      titleAr: true,
      metaDescription: true,
      metaDescriptionEn: true,
      metaDescriptionAr: true,
      category: true,
    },
    take: 4,
    orderBy: { updatedAt: "desc" },
  });

  const title =
    lang === "en"
      ? article.titleEn || article.title
      : lang === "ar"
      ? article.titleAr || article.title
      : article.title;
  const rawHtml =
    lang === "en"
      ? article.contentHtmlEn || article.contentHtml
      : lang === "ar"
      ? article.contentHtmlAr || article.contentHtml
      : article.contentHtml;
  const metaTitle =
    lang === "en"
      ? article.metaTitleEn || article.metaTitle
      : lang === "ar"
      ? article.metaTitleAr || article.metaTitle
      : article.metaTitle;
  const metaDescription =
    (lang === "en"
      ? article.metaDescriptionEn || article.metaDescription
      : lang === "ar"
      ? article.metaDescriptionAr || article.metaDescription
      : article.metaDescription) || title;
  const coverImageAlt =
    lang === "en"
      ? article.coverImageAltEn || article.coverImageAlt
      : lang === "ar"
      ? article.coverImageAltAr || article.coverImageAlt
      : article.coverImageAlt;

  const { htmlWithIds, toc } = injectHeadingIdsAndExtractToc(rawHtml);
  const extractedFaqs = extractFaqsFromHtml(rawHtml);
  const categoryLabel =
    content.ui.knowledgeBase.categories?.[article.category] || article.category;
  const isRegionalGuide =
    article.category === "Bölgesel SEO" ||
    article.category === "Bölgesel Rehber" ||
    CANONICAL_SEO_LOCATION_SLUGS.includes(article.slug);

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd
        data={articleMedicalJsonLd({
          slug: article.slug,
          title: metaTitle || title,
          description: metaDescription,
          coverImage: article.coverImage,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          category: categoryLabel,
          lang,
        })}
      />
      {extractedFaqs.length > 0 && (
        <JsonLd data={faqJsonLdFromItems(extractedFaqs)} />
      )}

      <article className="mx-auto max-w-4xl px-5 pt-32 pb-24">
        <Breadcrumbs
          lang={lang}
          items={[
            {
              name: lang === "en" ? "Home" : lang === "ar" ? "الرئيسية" : "Ana Sayfa",
              path: "/",
            },
            {
              name: content.ui.knowledgeBase.title,
              path: "/bilgi-bankasi",
            },
            {
              name: title,
              path: `/bilgi-bankasi/${article.slug}`,
            },
          ]}
        />

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs tracking-wider text-gold uppercase">
          <span>{categoryLabel}</span>
          <span className="text-muted/50">•</span>
          <span className="inline-flex items-center gap-1 text-foreground">
            <ShieldCheck size={13} className="text-gold" aria-hidden="true" />
            {article.author}
          </span>
          <span className="text-muted/50">•</span>
          <time
            dateTime={article.updatedAt.toISOString()}
            className="text-muted normal-case tracking-normal"
          >
            {new Date(article.updatedAt).toLocaleDateString(
              lang === "en" ? "en-US" : lang === "ar" ? "ar-SA" : "tr-TR",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            )}
          </time>
        </div>

        <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl leading-tight">
          {title}
        </h1>

        <div className="my-10 overflow-hidden rounded-2xl border border-line relative h-[300px] sm:h-[420px]">
          <Image
            src={article.coverImage || "/sac-ekimi-bilgi-bankasi-gorsel.jpg"}
            alt={
              coverImageAlt || `${title} ${content.ui.treatment.imageAltSuffix}`
            }
            fill
            sizes="(max-width: 768px) 100vw, 850px"
            className="object-cover"
            priority
            fetchPriority="high"
          />
        </div>

        {toc.length >= 2 && (
          <nav
            aria-label={
              lang === "en"
                ? "Table of Contents"
                : lang === "ar"
                ? "جدول المحتويات"
                : "İçindekiler"
            }
            className="my-8 rounded-2xl border border-line bg-card/70 p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {lang === "en"
                ? "Table of Contents"
                : lang === "ar"
                ? "محتويات المقال"
                : "İçindekiler"}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-muted">
              {toc
                .filter((item) => item.level === 2)
                .map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="hover:text-gold transition-colors inline-flex items-center gap-1.5"
                    >
                      <span className="text-gold">•</span>
                      <span>{item.text}</span>
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
        )}

        <div
          className="prose dark:prose-invert prose-gold max-w-none mt-10 text-base leading-8 text-foreground/85 prose-headings:font-display prose-headings:text-foreground prose-a:text-gold hover:prose-a:text-gold-soft prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: htmlWithIds }}
        />

        {isRegionalGuide && lang === "tr" && (
          <aside
            aria-label="Klinik Protokol Özeti"
            className="mt-10 rounded-2xl border border-line bg-card/80 p-6"
          >
            <h2 className="font-display text-2xl text-foreground">
              Şehitkamil Hastaneler Bölgesi VIP Klinik & Konforlu Anestezi Standartlarımız
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Halil Çetin Saç Ekim Merkezi, Gaziantep Şehitkamil Mücahitler Mahallesi Atay Plaza Kat: 8 adresinde 24+ yıllık vaka tecrübesiyle hizmet verir. Ağrı eşiği düşük misafirlerimiz için <strong>iğnesiz basınçlı / konforlu lokal anestezi</strong> seçeneği, tek hasta için açılan steril <strong>gerçek Safir kristal</strong>, <strong>Choi DHI kalem</strong> ve <strong>biyouyumlu Gold uçlar</strong> ile donör bölgede iz bırakmayan homojen mikro alım standart olarak uygulanır.
            </p>
          </aside>
        )}

        {/* Contextual Commercial Actions */}
        <div className="mt-12 flex flex-wrap gap-3 rounded-2xl border border-gold/25 bg-gold/5 p-6">
          <Link
            href={localizedPath(lang, "/sac-ekimi-fiyatlari")}
            className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-xs sm:text-sm font-bold text-white dark:text-black hover:bg-gold-soft transition-colors"
          >
            {lang === "en"
              ? "2026–2027 Cost & Graft Calculator"
              : lang === "ar"
              ? "حاسبة البصيلات والأسعار 2026–2027"
              : "2026 – 2027 Fiyat Rehberi & Greft Hesaplama"}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link
            href={localizedPath(lang, "/tedaviler")}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-5 py-2.5 text-xs sm:text-sm font-medium text-foreground hover:border-gold/50 hover:text-gold transition-colors"
          >
            {lang === "en"
              ? "Sapphire FUE, DHI & Gold Treatments"
              : lang === "ar"
              ? "تقنيات السفير FUE و DHI"
              : "Safir FUE, DHI & Gold Tedavileri"}
          </Link>
          <Link
            href={localizedPath(lang, "/hizmet-bolgeleri")}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-5 py-2.5 text-xs sm:text-sm font-medium text-foreground hover:border-gold/50 hover:text-gold transition-colors"
          >
            {lang === "en"
              ? "Regional VIP Travel Guide"
              : lang === "ar"
              ? "دليل المدن المجاورة"
              : "Gaziantep & Çevre İller VIP Ulaşım"}
          </Link>
        </div>

        <SpecialistEeatCard content={content} lang={lang} />

        {article.metaKeywords && (
          <div className="mt-14 border-t border-line pt-8">
            <h2 className="text-sm font-medium text-foreground mb-4">
              {lang === "en" ? "Related Topics" : lang === "ar" ? "مواضيع ذات صلة" : "İlgili Konular ve Etiketler"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {article.metaKeywords.split(",").map((keyword, i) => (
                <span
                  key={i}
                  className="rounded-full border border-line bg-card px-3 py-1.5 text-xs text-muted"
                >
                  {keyword.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-line pt-12">
            <h2 className="font-display text-3xl text-foreground">
              {lang === "en"
                ? "Related Medical & Regional Guides"
                : lang === "ar"
                ? "مقالات وأدلة ذات صلة"
                : "İlgili Saç Ekimi Rehberleri"}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => {
                const relTitle =
                  lang === "en"
                    ? rel.titleEn || rel.title
                    : lang === "ar"
                    ? rel.titleAr || rel.title
                    : rel.title;
                const relDesc =
                  lang === "en"
                    ? rel.metaDescriptionEn || rel.metaDescription
                    : lang === "ar"
                    ? rel.metaDescriptionAr || rel.metaDescription
                    : rel.metaDescription;
                return (
                  <Link
                    key={rel.id}
                    href={localizedPath(lang, `/bilgi-bankasi/${rel.slug}`)}
                    className="group rounded-2xl border border-line bg-card p-5 hover:border-gold/50 transition-all"
                  >
                    <h3 className="font-display text-xl text-foreground group-hover:text-gold transition-colors line-clamp-2">
                      {relTitle}
                    </h3>
                    {relDesc && (
                      <p className="mt-2 text-xs text-muted line-clamp-2 leading-relaxed">
                        {relDesc}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </article>

      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

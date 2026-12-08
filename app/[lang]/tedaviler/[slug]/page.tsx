import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FaqList } from "@/components/ui/faq-list";
import { SpecialistEeatCard } from "@/components/sections/specialist-eeat-card";
import {
  buildPageMetadata,
  extractFaqsFromHtml,
  faqJsonLdFromItems,
  injectHeadingIdsAndExtractToc,
  JsonLd,
  medicalProcedureJsonLd,
} from "@/lib/seo";
import { localizedPath } from "@/lib/utils";
import { MagneticButton } from "@/components/react-bits/magnetic-button";
import { CtaSection } from "@/components/sections/cta-section";

export const revalidate = 3600;

type Props = {
  params: Promise<{ slug: string; lang: string }>;
};

export async function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  const content = await getContent(params.lang);
  return content.treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, lang } = await params;
  const content = await getContent(lang);
  const treatment = content.treatments.find((t) => t.slug === slug);
  if (!treatment) return {};

  const title =
    treatment.metaTitle ||
    (lang === "tr"
      ? `${treatment.title} Gaziantep | Doğal Sonuç & 2026 Fiyatları`
      : treatment.title);
  const description = treatment.metaDescription || treatment.description.slice(0, 160);

  return buildPageMetadata({
    lang,
    path: `/tedaviler/${treatment.slug}`,
    title,
    description,
    image: treatment.image,
    imageAlt: treatment.imageAlt || treatment.title,
    keywords: [
      `${treatment.title.toLowerCase()} gaziantep`,
      `gaziantep ${treatment.title.toLowerCase()}`,
      `${treatment.title.toLowerCase()} fiyatları 2026`,
      "halil çetin saç ekimi",
    ],
  });
}

export default async function TreatmentPage({ params }: Props) {
  const { slug, lang } = await params;
  const content = await getContent(lang);
  const treatment = content.treatments.find((t) => t.slug === slug);
  if (!treatment) notFound();

  const rawHtml = treatment.contentHtml || `<p>${treatment.description}</p>`;
  const { htmlWithIds, toc } = injectHeadingIdsAndExtractToc(rawHtml);
  const extractedFaqs = treatment.faqs?.length
    ? treatment.faqs
    : extractFaqsFromHtml(rawHtml);

  const faqListItems = extractedFaqs.map((f, idx) => ({
    id: `${treatment.id}-faq-${idx}`,
    question: f.question,
    answer: f.answer,
  }));

  const otherTreatments = content.treatments.filter((t) => t.slug !== treatment.slug);

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd data={medicalProcedureJsonLd(treatment, content, lang)} />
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
              name:
                lang === "en"
                  ? "Treatments"
                  : lang === "ar"
                  ? "العلاجات"
                  : "Tedaviler",
              path: "/tedaviler",
            },
            {
              name: treatment.title,
              path: `/tedaviler/${treatment.slug}`,
            },
          ]}
        />

        <h1 className="mt-8 font-display text-4xl sm:text-5xl md:text-7xl leading-tight">
          {treatment.title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted">{treatment.excerpt}</p>

        <div className="mt-8 flex flex-wrap gap-3 text-xs sm:text-sm text-gold">
          <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5">
            {treatment.grafts}
          </span>
          <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5">
            {treatment.duration}
          </span>
          {treatment.recovery && (
            <span className="rounded-full border border-line bg-card px-4 py-1.5 text-foreground/85">
              {treatment.recovery}
            </span>
          )}
        </div>

        {treatment.image && (
          <div className="my-10 overflow-hidden rounded-2xl border border-line relative h-[320px] sm:h-[420px]">
            <Image
              src={treatment.image}
              alt={
                treatment.imageAlt ||
                `${treatment.title} ${content.ui.treatment.imageAltSuffix}`
              }
              fill
              sizes="(max-width: 768px) 100vw, 850px"
              className="object-cover opacity-95"
              priority
              fetchPriority="high"
            />
          </div>
        )}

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
                ? "In This Clinical Guide"
                : lang === "ar"
                ? "محتويات الدليل الطبي"
                : "Bu Tedavi Rehberinde"}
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

        <div className="gold-line my-10 h-px" />

        <div
          className="prose dark:prose-invert prose-gold max-w-none text-base leading-8 text-foreground/85 prose-headings:font-display prose-headings:text-foreground prose-a:text-gold hover:prose-a:text-gold-soft prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: htmlWithIds }}
        />

        {treatment.faqs && treatment.faqs.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-3xl text-foreground">
              {lang === "en"
                ? `${treatment.title} — Frequently Asked Questions`
                : lang === "ar"
                ? `الأسئلة الشائعة حول ${treatment.title}`
                : `${treatment.title} Hakkında Sık Sorulan Sorular`}
            </h2>
            <div className="mt-6">
              <FaqList items={faqListItems} />
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <MagneticButton
            href={localizedPath(lang, "/randevu")}
            className="bg-gold text-black"
          >
            {content.ui.treatment.analyzeBtn}
          </MagneticButton>
          <Link
            href={localizedPath(lang, "/sac-ekimi-fiyatlari")}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card px-6 py-3.5 text-sm font-medium text-foreground hover:border-gold hover:text-gold transition-colors"
          >
            {lang === "en"
              ? "Calculate Grafts & 2026 Cost"
              : lang === "ar"
              ? "حاسبة البصيلات والأسعار"
              : "Greft Hesapla & 2026 Fiyat Rehberi"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <SpecialistEeatCard content={content} lang={lang} />

        {/* Related Treatments Internal Linking Mesh */}
        {otherTreatments.length > 0 && (
          <section className="mt-16 border-t border-line pt-12">
            <h2 className="font-display text-3xl text-foreground">
              {lang === "en"
                ? "Other Gaziantep Hair Restoration Protocols"
                : lang === "ar"
                ? "تقنيات زراعة الشعر الأخرى"
                : "Diğer Gaziantep Saç & Sakal Ekimi Tedavilerimiz"}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherTreatments.slice(0, 6).map((t) => (
                <Link
                  key={t.id}
                  href={localizedPath(lang, `/tedaviler/${t.slug}`)}
                  className="group rounded-2xl border border-line bg-card p-5 hover:border-gold/50 transition-all"
                >
                  <p className="text-[11px] uppercase tracking-wider text-gold">
                    {t.grafts}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl text-foreground group-hover:text-gold transition-colors">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted line-clamp-2 leading-relaxed">
                    {t.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

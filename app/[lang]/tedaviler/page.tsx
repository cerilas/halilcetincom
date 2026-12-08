import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PinCard } from "@/components/ui/pin-card";
import { CtaSection } from "@/components/sections/cta-section";
import { buildPageMetadata } from "@/lib/seo";
import { localizedPath } from "@/lib/utils";

export const revalidate = 3600;

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;

  if (lang === "en") {
    return buildPageMetadata({
      lang,
      path: "/tedaviler",
      title: "Gaziantep Sapphire FUE, DHI & Gold Hair Transplant Treatments",
      description:
        "Explore Sapphire FUE, DHI Choi Pen, Gold FUE, Unshaven Hair Transplant, Beard, Eyebrow, and Female Hair Restoration protocols in Gaziantep.",
      keywords: [
        "sapphire fue gaziantep",
        "dhi hair transplant gaziantep",
        "unshaven hair transplant",
        "gold hair transplant",
        "beard eyebrow transplant gaziantep",
      ],
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/tedaviler",
      title: "تقنيات وعلاجات زراعة الشعر في غازي عنتاب: السفير FUE و DHI والذهبية",
      description:
        "تعرف على تقنيات زراعة الشعر السفير FUE، أقلام تشوي DHI، زراعة الشعر بدون حلاقة، وزراعة اللحية والحواجب في غازي عنتاب.",
    });
  }

  return buildPageMetadata({
    lang,
    path: "/tedaviler",
    title: "Gaziantep Saç Ekimi Yöntemleri: Safir FUE, DHI, Gold & Tıraşsız Ekim",
    description:
      "Gaziantep saç ekimi merkezimizde uygulanan Safir FUE, DHI (Choi Kalem), Gold Saç Ekimi, Tıraşsız Saç Ekimi, Sakal, Bıyık, Kaş ve Kadınlarda Saç Ekimi tedavileri.",
    keywords: [
      "gaziantep safir fue saç ekimi",
      "gaziantep dhi saç ekimi",
      "gaziantep gold saç ekimi",
      "gaziantep tıraşsız saç ekimi",
      "gaziantep sakal ekimi",
      "gaziantep kaş ekimi",
      "kadınlarda saç ekimi gaziantep",
    ],
  });
}

export default async function TreatmentsPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);

  return (
    <SiteShell content={content} lang={lang}>
      <section className="mx-auto max-w-6xl px-5 pt-32 pb-20">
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
                  : "Saç Ekimi Tedavileri",
              path: "/tedaviler",
            },
          ]}
        />

        <p className="mt-8 text-xs tracking-[0.28em] text-gold uppercase">
          {content.ui.home.treatmentsEyebrow}
        </p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl">
          {content.ui.treatment.pageTitle}
        </h1>
        <p className="mt-6 max-w-2xl text-muted leading-relaxed">
          {content.ui.treatment.pageSubtitle}
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {content.treatments.map((treatment) => (
            <Link
              key={treatment.id}
              href={localizedPath(lang, `/tedaviler/${treatment.slug}`)}
            >
              <PinCard title={treatment.grafts}>
                <div className="min-h-[280px] p-7 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-3xl">{treatment.title}</h2>
                    <p className="mt-2 font-medium text-sm text-foreground/80">
                      {treatment.excerpt}
                    </p>

                    {treatment.image && (
                      <div className="my-6 overflow-hidden rounded-xl border border-line relative h-48">
                        <Image
                          src={treatment.image}
                          alt={
                            treatment.imageAlt ||
                            `${treatment.title} ${content.ui.treatment.imageAltSuffix}`
                          }
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        />
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {treatment.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between text-xs text-gold">
                    <span>{treatment.duration}</span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      {lang === "en"
                        ? "View Protocol"
                        : lang === "ar"
                        ? "تفاصيل العلاج"
                        : "Protokolü İncele"}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </PinCard>
            </Link>
          ))}
        </div>
      </section>
      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

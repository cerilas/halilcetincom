import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CtaSection } from "@/components/sections/cta-section";
import { buildPageMetadata, JsonLd } from "@/lib/seo";
import { localizedPath, siteUrl } from "@/lib/utils";

export const revalidate = 3600;

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;

  if (lang === "en") {
    return buildPageMetadata({
      lang,
      path: "/halil-cetin-kimdir",
      title: "Who is Hair Transplant Specialist Halil Çetin? | Gaziantep",
      description:
        "Learn about Gaziantep's leading hair transplant specialist Halil Çetin: 24+ years of clinical experience, 21,000+ successful operations, and Sapphire FUE, DHI & Gold mastery.",
      image: "/about/gaziantep-sac-ekim-uzmani-halil-cetin.png",
      keywords: [
        "halil cetin hair transplant",
        "gaziantep hair transplant specialist",
        "best hair transplant doctor gaziantep",
      ],
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/halil-cetin-kimdir",
      title: "من هو أخصائي زراعة الشعر خليل جتين؟ | غازي عنتاب",
      description:
        "تعرف على أخصائي زراعة الشعر الرائد في غازي عنتاب خليل جتين: خبرة تتجاوز 24 عاماً وأكثر من 21,000 عملية ناجحة بتقنيات السفير FUE و DHI.",
      image: "/about/gaziantep-sac-ekim-uzmani-halil-cetin.png",
    });
  }

  return buildPageMetadata({
    lang,
    path: "/halil-cetin-kimdir",
    title: "Saç Ekim Uzmanı Halil Çetin Kimdir? | Gaziantep Saç Ekimi",
    description:
      "Gaziantep'in en çok tercih edilen saç ekim uzmanı Halil Çetin hakkında detaylı bilgi. 24 yılı aşkın klinik tecrübe, 21.000'den fazla başarılı saç-sakal ekimi ve Safir FUE & DHI uzmanlığı.",
    image: "/about/gaziantep-sac-ekim-uzmani-halil-cetin.png",
    keywords: [
      "Halil Çetin kimdir",
      "Gaziantep saç ekim uzmanı",
      "Halil Çetin saç ekimi",
      "Gaziantep en iyi saç ekim uzmanı",
      "Safir FUE uzmanı Gaziantep",
    ],
  });
}

export default async function HalilCetinPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);
  const url = siteUrl();

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${url}${localizedPath(lang, "/halil-cetin-kimdir")}`,
          mainEntity: {
            "@id": `${url}/#person`,
          },
        }}
      />
      <article className="pb-32 pt-32">
        <div className="mx-auto max-w-6xl px-5">
          <Breadcrumbs
            lang={lang}
            items={[
              {
                name: lang === "en" ? "Home" : lang === "ar" ? "الرئيسية" : "Ana Sayfa",
                path: "/",
              },
              {
                name: "Halil Çetin",
                path: "/halil-cetin-kimdir",
              },
            ]}
          />

          {/* Header Section */}
          <div className="mt-10 mb-16 md:mb-24 text-center">
            <p className="text-xs tracking-[0.2em] text-gold uppercase mb-4 font-medium">
              {content.about.eyebrow}
            </p>
            <h1 className="font-display text-5xl md:text-7xl mb-6">
              {content.about.title} <br />
              <span className="text-gold">{content.about.titleName}</span>
            </h1>
            <p className="mx-auto max-w-2xl text-muted text-lg leading-relaxed">
              {content.about.heroText}
            </p>
          </div>

          {/* First Image & Bio Section */}
          <section className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center mb-24">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-gold/30 to-gold/0 opacity-20 blur-xl transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card aspect-[3/4] md:aspect-auto md:h-[600px]">
                <Image
                  src="/about/gaziantep-sac-ekim-uzmani-halil-cetin.png"
                  alt="Gaziantep Saç Ekim Uzmanı Halil Çetin Şehitkamil VIP Kliniğinde"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105 object-top"
                  priority
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full border border-gold/20 bg-background/80 backdrop-blur-md flex items-center justify-center text-center p-4 shadow-2xl">
                <div>
                  <span className="block font-display text-3xl text-gold">
                    {content.about.experienceYears}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-muted font-bold">
                    {content.about.experienceText}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="font-display text-3xl md:text-4xl">
                {content.about.section1.title}
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p dangerouslySetInnerHTML={{ __html: content.about.section1.p1 }} />
                <p dangerouslySetInnerHTML={{ __html: content.about.section1.p2 }} />
                <p dangerouslySetInnerHTML={{ __html: content.about.section1.p3 }} />
              </div>
            </div>
          </section>

          {/* Second Image & Technique Section */}
          <section className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center mb-24">
            <div className="order-1 lg:order-2 relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-l from-gold/30 to-gold/0 opacity-20 blur-xl transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card aspect-[4/3]">
                <Image
                  src="/halil-cetin-sac-ekimi-operasyonu.jpg"
                  alt="Gaziantep Safir FUE Saç Ekimi Operasyon Anı - Uzman Halil Çetin"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="order-2 lg:order-1 flex flex-col gap-6">
              <h2 className="font-display text-3xl md:text-4xl">
                {content.about.section2.title}
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p dangerouslySetInnerHTML={{ __html: content.about.section2.p1 }} />
                <p dangerouslySetInnerHTML={{ __html: content.about.section2.p2 }} />
              </div>
            </div>
          </section>

          {/* Clinic & Results Gallery */}
          <section className="mb-24">
            <h2 className="font-display text-3xl mb-10 text-center">
              {content.about.galleryTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card aspect-[4/5] group">
                <Image
                  src="/about/en-iyi-sac-ekim-merkezi-gaziantep-vip.png"
                  alt="Gaziantep En İyi Saç Ekim Merkezi Şehitkamil VIP Klinik Ortamı"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card aspect-[4/5] group">
                <Image
                  src="/about/uzman-halil-cetin-gaziantep-klinik.jpg"
                  alt="Saç Ekim Uzmanı Halil Çetin Gaziantep VIP Klinik"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 object-top"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card aspect-[4/5] group">
                <Image
                  src="/about/dhi-sac-ekimi-uzmani-halil-cetin-klinik.png"
                  alt="DHI Saç Ekimi Uzmanı Halil Çetin Başarılı Operasyon Sonuçları"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 object-top"
                />
              </div>
            </div>
          </section>

          {/* Qualifications List */}
          <section className="mx-auto max-w-4xl bg-card border border-line rounded-3xl p-8 md:p-12 mb-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[100px]" />
            <h2 className="font-display text-3xl mb-10 text-center">
              {content.about.qualificationsTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
              {content.about.qualifications.map((item: string, index: number) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2
                    className="text-gold shrink-0 mt-0.5"
                    size={20}
                    aria-hidden="true"
                  />
                  <p className="text-sm text-muted/90 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                href={localizedPath(lang, "/randevu")}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-medium text-black transition-transform hover:scale-105"
              >
                {content.about.ctaBtn} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={localizedPath(lang, "/tedaviler")}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-background px-8 py-4 text-sm font-medium text-foreground hover:border-gold/50 hover:text-gold transition-colors"
              >
                {lang === "en"
                  ? "Explore Treatments"
                  : lang === "ar"
                  ? "استكشف التقنيات"
                  : "Tedavi Yöntemlerini İncele"}
              </Link>
            </div>
          </section>
        </div>
      </article>

      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

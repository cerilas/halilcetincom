import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProcessRail } from "@/components/sections/process-rail";
import { CtaSection } from "@/components/sections/cta-section";
import { buildPageMetadata, howToProcessJsonLd, JsonLd } from "@/lib/seo";

export const revalidate = 3600;

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;

  if (lang === "en") {
    return buildPageMetadata({
      lang,
      path: "/surec",
      title: "6-Step Hair Transplant Process & 12-Month Recovery Timeline",
      description:
        "From trichological donor analysis and golden-ratio hairline design to painless graft extraction, Sapphire FUE/DHI implantation, first wash, and 12-month growth in Gaziantep.",
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/surec",
      title: "مراحل عملية زراعة الشعر في 6 خطوات ومتابعة 12 شهراً",
      description:
        "تعرف على خطوات زراعة الشعر في عيادة خليل جتين بغازي عنتاب بدءاً من التحليل وتصميم خط الجبهة وحتى الغسيل الأول والنتيجة النهائية بعد 12 شهراً.",
    });
  }

  return buildPageMetadata({
    lang,
    path: "/surec",
    title: "Adım Adım Saç Ekimi Süreci, İlk Yıkama ve 12 Aylık İyileşme Takvimi",
    description:
      "Gaziantep Halil Çetin Saç Ekim Merkezi'nde ücretsiz saç analizinden altın oran çizime, ağrısız Safir FUE / DHI ekimden ilk yıkama, şok dökülme ve 12. ay sonuca kadar tüm aşamalar.",
    keywords: [
      "saç ekimi süreci",
      "saç ekimi aşamaları",
      "saç ekimi sonrası ilk yıkama",
      "şok dökülme süreci",
      "gaziantep saç ekimi nasıl yapılır",
    ],
  });
}

export default async function ProcessPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd data={howToProcessJsonLd(content, lang)} />
      <div className="mx-auto max-w-6xl px-5 pt-32">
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
                  ? "Process"
                  : lang === "ar"
                  ? "مراحل العملية"
                  : "Saç Ekimi Süreci",
              path: "/surec",
            },
          ]}
        />
        <header className="mt-8 max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-gold uppercase">
            {content.ui.home.processEyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl leading-tight">
            {lang === "en"
              ? "Step-by-Step Gaziantep Hair Transplant Protocol"
              : lang === "ar"
              ? "مراحل وبروتوكول زراعة الشعر خطوة بخطوة"
              : "Gaziantep Saç Ekimi Süreci ve 12 Aylık İyileşme Protokolü"}
          </h1>
          <p className="mt-4 text-base text-muted leading-relaxed">
            {lang === "en"
              ? "Every stage from your initial donor evaluation to your 12th-month final density check is documented and personally supervised."
              : lang === "ar"
              ? "من الفحص الأولي وتصميم خط الشعر وحتى النتيجة النهائية في الشهر الثاني عشر بإشراف مباشر من الأخصائي خليل جتين."
              : "Ücretsiz donör analizinden operasyon günü konforunuza, klinikte ilk yıkamadan 12. ay final kontrolünüze kadar şeffaf, planlı ve birebir takipli 6 aşama."}
          </p>
        </header>
      </div>
      <div className="-mt-8">
        <ProcessRail
          steps={content.process}
          eyebrow={content.ui.home.processEyebrow}
          title={content.ui.home.processTitle}
        />
      </div>
      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

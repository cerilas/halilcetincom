import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";
import { BookingClient } from "./booking-client";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;

  if (lang === "en") {
    return buildPageMetadata({
      lang,
      path: "/randevu",
      title: "Book Free Hair Analysis Appointment | Gaziantep",
      description:
        "Schedule your free hair transplant consultation and trichological donor analysis online at Halil Çetin Clinic in Şehitkamil, Gaziantep.",
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/randevu",
      title: "احجز موعد استشارة وتحليل مجاني للشعر | غازي عنتاب",
      description:
        "احجز موعدك عبر الإنترنت لإجراء تحليل مجاني للشعر واستشارة زراعة الشعر في عيادة خليل جتين بغازي عنتاب.",
    });
  }

  return buildPageMetadata({
    lang,
    path: "/randevu",
    title: "Online Saç Ekimi & Ücretsiz Analiz Randevusu Al | Gaziantep",
    description:
      "Gaziantep Halil Çetin Saç Ekim Merkezi'nde ücretsiz saç analizi, ön görüşme, PRP bakım ve kontrol için online randevunuzu hemen oluşturun.",
    keywords: [
      "gaziantep saç ekimi randevu",
      "halil çetin randevu al",
      "ücretsiz saç analizi randevusu gaziantep",
    ],
  });
}

export default async function RandevuPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);

  return (
    <SiteShell content={content}>
      <section className="min-h-screen pt-32 pb-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            lang={lang}
            items={[
              {
                name: lang === "en" ? "Home" : lang === "ar" ? "الرئيسية" : "Ana Sayfa",
                path: "/",
              },
              {
                name: content.ui.booking.title,
                path: "/randevu",
              },
            ]}
          />

          <div className="text-center mt-8 mb-12">
            <h1 className="font-display text-4xl sm:text-5xl mb-4">
              {content.ui.booking.title}
            </h1>
            <p className="text-muted max-w-xl mx-auto">
              {content.ui.booking.description}
            </p>
          </div>

          <div className="bg-card border border-line rounded-3xl p-6 md:p-10 shadow-2xl">
            <BookingClient content={content} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

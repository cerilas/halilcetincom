import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";
import { localizedPath, whatsappHref } from "@/lib/utils";
import { ContactForm } from "@/components/sections/contact-form";
import { ProtectedEmailLink } from "@/components/ui/protected-email-link";

export const revalidate = 3600;

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;

  if (lang === "en") {
    return buildPageMetadata({
      lang,
      path: "/iletisim",
      title: "Contact & Free Hair Analysis Appointment | Şehitkamil Gaziantep",
      description:
        "Contact Halil Çetin Hair Transplant Clinic at Atay Plaza, Şehitkamil / Gaziantep. Send photos via WhatsApp for a free hair & graft analysis.",
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/iletisim",
      title: "اتصل بنا واحجز استشارة مجانية لزراعة الشعر | غازي عنتاب",
      description:
        "تواصل مع مركز خليل جتين لزراعة الشعر في أتاي بلازا، شهيت كامل / غازي عنتاب للحصول على تحليل مجاني للشعر عبر واتساب.",
    });
  }

  return buildPageMetadata({
    lang,
    path: "/iletisim",
    title: "İletişim, Adres & Ücretsiz Saç Analizi | Şehitkamil Gaziantep",
    description:
      "Gaziantep Şehitkamil Mücahitler Mah. Atay Plaza'daki Halil Çetin Saç Ekim Merkezi adres, telefon, yol tarifi ve WhatsApp ücretsiz saç analizi iletişim hattı.",
    keywords: [
      "halil çetin saç ekimi iletişim",
      "gaziantep saç ekim merkezi adres",
      "şehitkamil saç ekimi telefon",
      "ücretsiz saç analizi gaziantep",
    ],
  });
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);

  return (
    <SiteShell content={content}>
      <section className="mx-auto max-w-6xl px-5 pt-32 pb-24">
        <Breadcrumbs
          lang={lang}
          items={[
            {
              name: lang === "en" ? "Home" : lang === "ar" ? "الرئيسية" : "Ana Sayfa",
              path: "/",
            },
            {
              name: content.ui.contact.eyebrow,
              path: "/iletisim",
            },
          ]}
        />

        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.28em] text-gold uppercase">
              {content.ui.contact.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">
              {content.ui.contact.title}
            </h1>
            <div className="mt-10 mb-10">
              <p className="text-xs tracking-[0.2em] text-muted uppercase mb-4">
                {content.ui.contact.callNow}
              </p>
              <a
                href={`tel:${content.clinic.phone.replace(/\s+/g, "")}`}
                className="group flex flex-wrap items-center gap-4 text-3xl sm:text-4xl lg:text-5xl font-display text-foreground hover:text-gold transition-colors duration-300"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-card group-hover:border-gold/50 group-hover:bg-gold/5 transition-all">
                  <Phone className="h-6 w-6 text-gold" aria-hidden="true" />
                </div>
                <span className="tracking-tight">{content.clinic.phone}</span>
              </a>
            </div>

            <div className="space-y-6 text-sm text-muted border-t border-line pt-8">
              <div className="flex gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p className="leading-relaxed">{content.clinic.address}</p>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p>{content.clinic.hours}</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <ProtectedEmailLink
                  email={content.clinic.email}
                  className="hover:text-gold transition-colors text-left"
                />
              </div>
              <div className="flex items-center gap-4">
                <img
                  src="/whatsapp.png"
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 object-contain"
                />
                <a
                  href={whatsappHref(
                    content.clinic.whatsapp,
                    content.ui.whatsappAnalysis
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-[#25D366] transition-colors"
                >
                  {content.ui.contact.whatsappLine}
                </a>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href={localizedPath(lang, "/hizmet-bolgeleri")}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
              >
                {lang === "en"
                  ? "Traveling from neighboring cities? View VIP transport & hotel guide"
                  : lang === "ar"
                  ? "قادم من خارج غازي عنتاب؟ شاهد دليل المواصلات والإقامة VIP"
                  : "Çevre illerden mi geliyorsunuz? Mesafe & VIP konaklama rehberini inceleyin"}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <ContactForm formLabels={content.ui.contact.form} />
        </div>
      </section>
    </SiteShell>
  );
}

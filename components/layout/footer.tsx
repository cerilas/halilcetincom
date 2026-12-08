import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import type { SiteContent } from "@/lib/types";
import { CANONICAL_FOOTER_FAQ_SLUGS, PRIMARY_REGIONAL_HUB_SLUGS } from "@/lib/seo";
import { inferLang, localizedPath, slugifyTr } from "@/lib/utils";
import { ProtectedEmailLink } from "@/components/ui/protected-email-link";

export function Footer({
  content,
  lang,
}: {
  content: SiteContent;
  lang?: string;
}) {
  const currentLocale = lang ?? inferLang(content.ui.appointment);
  const getHref = (path: string) => localizedPath(currentLocale, path);

  const extraFooterLinks = [
    {
      href: "/sac-ekimi-fiyatlari",
      label:
        currentLocale === "en"
          ? "Pricing & Graft Calculator"
          : currentLocale === "ar"
          ? "الأسعار وحاسبة البصيلات"
          : "Saç Ekimi Fiyatları & Greft Hesaplama",
    },
    {
      href: "/hizmet-bolgeleri",
      label:
        currentLocale === "en"
          ? "Gaziantep & Neighboring Cities"
          : currentLocale === "ar"
          ? "غازي عنتاب والمدن المجاورة"
          : "Gaziantep ve Çevre İller",
    },
    {
      href: "/randevu",
      label: content.ui.appointment,
    },
  ];

  const existingHrefs = new Set(content.headerLinks.map((l) => l.href));
  const quickLinks = [
    ...content.headerLinks,
    ...extraFooterLinks.filter((l) => !existingHrefs.has(l.href)),
  ];

  // Focus footer internal link equity on top 10 high-intent medical FAQs & 20 primary province/Gaziantep hubs
  const primaryHubSet = new Set<string>(PRIMARY_REGIONAL_HUB_SLUGS);
  const curatedLocations = content.seoLocations
    .map((label, idx) => ({
      label,
      slug:
        content.seoLocationSlugs?.[idx] ||
        slugifyTr(label),
    }))
    .filter((item) => primaryHubSet.has(item.slug));

  const curatedFaqs = content.footerFaqs.slice(0, 10).map((label, idx) => ({
    label,
    slug:
      content.footerFaqSlugs?.[idx] ||
      CANONICAL_FOOTER_FAQ_SLUGS[idx] ||
      slugifyTr(label),
  }));

  return (
    <footer className="cv-auto border-t border-line bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 bottom-0 h-[400px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />

      {/* Main Top Tier */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-4">
          <Link href={getHref("/")}>
            <Image
              src="/DARK-BG.png"
              alt="Halil Çetin Saç Ekim Merkezi Gaziantep"
              width={96}
              height={32}
              sizes="96px"
              loading="lazy"
              className="h-8 w-auto opacity-90 transition-opacity hover:opacity-100 hidden dark:block"
            />
            <Image
              src="/LIGHT-BG.png"
              alt="Halil Çetin Saç Ekim Merkezi Gaziantep"
              width={96}
              height={32}
              sizes="96px"
              loading="lazy"
              className="h-8 w-auto opacity-90 transition-opacity hover:opacity-100 block dark:hidden"
            />
          </Link>
          <p className="mt-6 max-w-sm font-display text-3xl leading-tight text-foreground/90">
            {content.clinic.tagline}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {content.seo.description}
          </p>
        </div>

        <div className="md:col-span-3 lg:col-span-3">
          <p className="text-xs tracking-[0.2em] text-gold uppercase mb-6 font-medium">
            {content.ui.quickLinks}
          </p>
          <ul className="flex flex-col gap-3.5 text-sm text-muted/80">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={getHref(link.href)} className="hover:text-gold transition-colors inline-block">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 lg:col-span-5">
          <p className="text-xs tracking-[0.2em] text-gold uppercase mb-6 font-medium">
            {content.ui.contactInfo}
          </p>
          <div className="space-y-4 text-sm text-muted/80 mb-8">
            <p className="flex items-start gap-3">
              <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-gold/50" />
              <span className="leading-relaxed">{content.clinic.address}</span>
            </p>
            <p className="flex items-center gap-3">
              <Clock size={16} aria-hidden="true" className="shrink-0 text-gold/50" />
              <span>{content.clinic.hours}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone size={16} aria-hidden="true" className="shrink-0 text-gold/50" />
              <a href={`tel:${content.clinic.phone.replace(/\s+/g, "")}`} className="hover:text-gold transition-colors">
                {content.clinic.phone}
              </a>
            </p>
            <div className="flex items-center gap-3">
              <Mail size={16} aria-hidden="true" className="shrink-0 text-gold/50" />
              <ProtectedEmailLink
                email={content.clinic.email}
                className="hover:text-gold transition-colors text-left"
              />
            </div>
            <a
              href={`https://wa.me/${content.clinic.whatsapp}?text=${encodeURIComponent(content.ui.whatsappCta)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-max items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105"
            >
              <Image
                src="/whatsapp.png"
                alt=""
                width={20}
                height={20}
                sizes="20px"
                loading="lazy"
                className="h-5 w-5 object-contain"
              />
              {content.ui.whatsappAria}
            </a>
          </div>

          <div className="h-48 w-full rounded-xl overflow-hidden border border-line opacity-80 hover:opacity-100 transition-opacity">
            <iframe
              src="https://maps.google.com/maps?q=37.0748307,37.3705138&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(90%) contrast(80%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Halil Çetin Saç Ekim Merkezi Şehitkamil Gaziantep Konumu"
            />
          </div>
        </div>
      </div>

      {/* Middle Tier: Curated FAQs & Primary Regional Authority Hubs */}
      <div className="relative z-10 border-t border-black/5 dark:border-white/5 bg-black/[0.01] dark:bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-5 py-14">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* FAQs */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs tracking-[0.2em] text-gold uppercase font-medium">
                  {content.ui.faqTitle}
                </p>
                <Link
                  href={getHref("/bilgi-bankasi")}
                  className="text-xs text-gold hover:underline"
                >
                  {currentLocale === "en"
                    ? "All Guides →"
                    : currentLocale === "ar"
                    ? "جميع المقالات ←"
                    : "Tüm Rehberler →"}
                </Link>
              </div>
              <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {curatedFaqs.map((faq) => (
                  <li key={faq.slug}>
                    <Link
                      href={getHref(`/bilgi-bankasi/${faq.slug}`)}
                      className="text-xs text-muted/75 hover:text-gold transition-colors line-clamp-1"
                    >
                      {faq.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Regional Hubs */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-xs tracking-[0.2em] text-gold uppercase font-medium">
                  {content.ui.serviceAreas}
                </p>
                <Link
                  href={getHref("/hizmet-bolgeleri")}
                  className="text-xs text-gold hover:underline"
                >
                  {currentLocale === "en"
                    ? "All Neighboring Cities →"
                    : currentLocale === "ar"
                    ? "عرض جميع المدن ←"
                    : "Tüm İl & İlçe Ulaşım Tablosu →"}
                </Link>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5">
                {curatedLocations.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={getHref(`/bilgi-bankasi/${loc.slug}`)}
                      className="text-xs text-muted/70 hover:text-gold transition-colors truncate block"
                    >
                      {loc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tier: Legal & Copyright */}
      <div className="relative z-10 border-t border-black/5 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-5 py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap items-center gap-4 text-[11px] text-muted/60">
              {content.legalLinks.map((link, i) => (
                <li key={i}>
                  <Link href={getHref(link.href)} className="hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 text-muted/60">
              <a
                href="https://www.instagram.com/halilcetinsacekim/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram — Halil Çetin Saç Ekim Merkezi"
                className="hover:text-gold transition-colors"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.google.com/maps?cid=18181619494618076193"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Haritalar — Halil Çetin Saç Ekim Merkezi Gaziantep"
                className="hover:text-gold transition-colors"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted/40 border-t border-black/5 dark:border-white/5 pt-8">
            <span className="text-center sm:text-left">
              © {new Date().getFullYear()} {content.clinic.legalName}. {content.ui.allRightsReserved}
            </span>
            <div className="flex gap-6">
              <a
                href="https://cerilas.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                {content.ui.footer.developedBy}
              </a>
              <a
                href="/yonetim"
                rel="nofollow"
                className="hover:text-gold transition-colors"
              >
                {content.ui.footer.adminPanel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

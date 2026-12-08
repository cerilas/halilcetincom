import type { Metadata } from "next";
import type { SiteContent, Treatment } from "@/lib/types";
import { localizedPath, siteUrl, slugifyTr } from "@/lib/utils";

export const OG_LOCALE_MAP: Record<string, string> = {
  tr: "tr_TR",
  en: "en_US",
  ar: "ar_SA",
};

export const SERVED_CITIES_AND_DISTRICTS = [
  { name: "Gaziantep", type: "City", wikidata: "https://www.wikidata.org/wiki/Q93338" },
  { name: "Şehitkamil", type: "AdministrativeArea" },
  { name: "Şahinbey", type: "AdministrativeArea" },
  { name: "Nizip", type: "City" },
  { name: "İslahiye", type: "City" },
  { name: "Nurdağı", type: "City" },
  { name: "Oğuzeli", type: "City" },
  { name: "Kahramanmaraş", type: "City", wikidata: "https://www.wikidata.org/wiki/Q48292" },
  { name: "Şanlıurfa", type: "City", wikidata: "https://www.wikidata.org/wiki/Q133118" },
  { name: "Kilis", type: "City", wikidata: "https://www.wikidata.org/wiki/Q127892" },
  { name: "Adıyaman", type: "City", wikidata: "https://www.wikidata.org/wiki/Q168158" },
  { name: "Osmaniye", type: "City", wikidata: "https://www.wikidata.org/wiki/Q206905" },
  { name: "Hatay", type: "AdministrativeArea" },
  { name: "İskenderun", type: "City" },
  { name: "Antakya", type: "City" },
  { name: "Adana", type: "City", wikidata: "https://www.wikidata.org/wiki/Q38545" },
  { name: "Mersin", type: "City", wikidata: "https://www.wikidata.org/wiki/Q134291" },
  { name: "Malatya", type: "City", wikidata: "https://www.wikidata.org/wiki/Q79847" },
  { name: "Diyarbakır", type: "City", wikidata: "https://www.wikidata.org/wiki/Q83061" },
  { name: "Mardin", type: "City", wikidata: "https://www.wikidata.org/wiki/Q131293" },
  { name: "Batman", type: "City" },
  { name: "Elazığ", type: "City" },
  { name: "Şırnak", type: "City" },
];

export const CANONICAL_FOOTER_FAQ_SLUGS = [
  "sac-ekimi-fiyatlari-2026-ne-kadar",
  "gaziantep-en-iyi-sac-ekim-merkezi-nasil-secilir",
  "sac-ekimi-islemi-acitir-mi-agrili-midir",
  "sac-ekimi-sonrasi-iyilesme-sureci-kac-gun-surer",
  "fue-mi-yoksa-dhi-sac-ekimi-mi-daha-iyi",
  "sac-ekimi-operasyonu-kac-saat-surer",
  "sac-ekimi-sonrasi-ilk-yikama-ne-zaman-yapilir",
  "tirassiz-sac-ekimi-mumkun-mu-kimlere-yapilir",
  "sac-ekimi-icin-uygun-yas-araligi-nedir",
  "ekilen-saclar-ileride-dokulur-mu-kalici-midir",
  "sac-ekimi-sonuclari-ne-zaman-tam-belli-olur",
  "sac-ekimi-sonrasi-sapka-takilir-mi",
  "sac-ekimi-sonrasi-spor-ve-egzersiz-ne-zaman-yapilir",
  "sac-ekiminden-sonra-iz-kalir-mi",
  "kadinlarda-sac-ekimi-nasil-yapilir",
  "sac-ekiminde-greft-hesaplama-nasil-yapilir",
  "sigara-ve-alkol-tuketimi-sac-ekimini-etkiler-mi",
  "sac-ekiminde-kok-hucre-ve-prp-tedavisi-faydali-mi",
  "seker-ve-tansiyon-hastalari-sac-ekimi-yaptirabilir-mi",
  "sac-ekimi-yaz-aylarinda-sicakta-yapilir-mi",
];

export const CANONICAL_SEO_LOCATION_SLUGS = [
  "gaziantep-sac-ekimi",
  "gaziantep-sahinbey-sac-ekimi",
  "gaziantep-sehitkamil-sac-ekimi",
  "nizip-sac-ekimi",
  "oguzeli-sac-ekimi",
  "islahiye-sac-ekimi",
  "nurdagi-sac-ekimi",
  "diyarbakir-sac-ekimi",
  "diyarbakir-kayapinar-sac-ekimi",
  "diyarbakir-yenisehir-sac-ekimi",
  "baglar-sac-ekimi",
  "sanliurfa-sac-ekimi",
  "urfa-karakopru-sac-ekimi",
  "siverek-sac-ekimi",
  "birecik-sac-ekimi",
  "viransehir-sac-ekimi",
  "mardin-sac-ekimi",
  "kiziltepe-sac-ekimi",
  "midyat-sac-ekimi",
  "nusaybin-sac-ekimi",
  "batman-sac-ekimi",
  "kozluk-sac-ekimi",
  "adiyaman-sac-ekimi",
  "besni-sac-ekimi",
  "kahta-sac-ekimi",
  "osmaniye-sac-ekimi",
  "kadirli-sac-ekimi",
  "duzici-sac-ekimi",
  "kahramanmaras-sac-ekimi",
  "elbistan-sac-ekimi",
  "onikisubat-sac-ekimi",
  "elazig-sac-ekimi",
  "malatya-sac-ekimi",
  "kilis-sac-ekimi",
  "sirnak-sac-ekimi",
  "cizre-sac-ekimi",
  "silopi-sac-ekimi",
  "hatay-sac-ekimi",
  "iskenderun-sac-ekimi",
  "antakya-sac-ekimi",
  "adana-sac-ekimi",
  "mersin-sac-ekimi",
];

export const PRIMARY_REGIONAL_HUB_SLUGS = [
  "gaziantep-sac-ekimi",
  "gaziantep-sehitkamil-sac-ekimi",
  "gaziantep-sahinbey-sac-ekimi",
  "nizip-sac-ekimi",
  "oguzeli-sac-ekimi",
  "islahiye-sac-ekimi",
  "nurdagi-sac-ekimi",
  "kilis-sac-ekimi",
  "kahramanmaras-sac-ekimi",
  "osmaniye-sac-ekimi",
  "sanliurfa-sac-ekimi",
  "adiyaman-sac-ekimi",
  "hatay-sac-ekimi",
  "iskenderun-sac-ekimi",
  "antakya-sac-ekimi",
  "adana-sac-ekimi",
  "mersin-sac-ekimi",
  "malatya-sac-ekimi",
  "diyarbakir-sac-ekimi",
  "mardin-sac-ekimi",
  "batman-sac-ekimi",
  "elazig-sac-ekimi",
  "sirnak-sac-ekimi",
] as const;

const PRIMARY_REGIONAL_SET = new Set<string>(PRIMARY_REGIONAL_HUB_SLUGS);
const ALL_LOCATION_SET = new Set<string>(CANONICAL_SEO_LOCATION_SLUGS);

export const MICRO_DISTRICT_REGIONAL_SLUGS = CANONICAL_SEO_LOCATION_SLUGS.filter(
  (s) => !PRIMARY_REGIONAL_SET.has(s)
);

export function getIndexedLocalesForArticle(
  slug: string,
  category?: string | null
): ("tr" | "en" | "ar")[] {
  const isRegional =
    category === "Bölgesel SEO" || ALL_LOCATION_SET.has(slug);

  if (!isRegional) {
    return ["tr", "en", "ar"];
  }

  // Flagship Gaziantep guide is indexed across all 3 languages
  if (slug === "gaziantep-sac-ekimi") {
    return ["tr", "en", "ar"];
  }

  // Primary surrounding province & Gaziantep district hubs are indexed in Turkish only
  // (preventing 80+ thin 100-word EN/AR doorway clones from diluting domain quality)
  if (PRIMARY_REGIONAL_SET.has(slug)) {
    return ["tr"];
  }

  // Outer-province micro-district pages remain accessible for users (follow) but noindex
  return [];
}

export function shouldIndexArticle(
  slug: string,
  category?: string | null,
  lang: string = "tr"
): boolean {
  const locales = getIndexedLocalesForArticle(slug, category);
  const normLang = lang === "en" || lang === "ar" ? lang : "tr";
  return locales.includes(normLang);
}

export function buildAlternates(
  lang: string,
  path: string = "/",
  indexedLocales: ("tr" | "en" | "ar")[] = ["tr", "en", "ar"]
) {
  const url = siteUrl();
  const languages: Record<string, string> = {};
  if (indexedLocales.includes("tr")) {
    languages["tr-TR"] = `${url}${localizedPath("tr", path)}`;
    languages["x-default"] = `${url}${localizedPath("tr", path)}`;
  }
  if (indexedLocales.includes("en")) {
    languages["en-US"] = `${url}${localizedPath("en", path)}`;
  }
  if (indexedLocales.includes("ar")) {
    languages["ar-SA"] = `${url}${localizedPath("ar", path)}`;
  }

  return {
    canonical: `${url}${localizedPath(lang, path)}`,
    ...(Object.keys(languages).length > 1 ? { languages } : {}),
  };
}

export function buildPageMetadata({
  lang,
  path = "/",
  title,
  description,
  keywords,
  image,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
  absoluteTitle = false,
  indexedLocales = ["tr", "en", "ar"],
}: {
  lang: string;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
  indexedLocales?: ("tr" | "en" | "ar")[];
}): Metadata {
  const url = siteUrl();
  const pageUrl = `${url}${localizedPath(lang, path)}`;
  const ogLocale = OG_LOCALE_MAP[lang] || "tr_TR";
  const alternateLocale = Object.entries(OG_LOCALE_MAP)
    .filter(([code]) => code !== lang && indexedLocales.includes(code as "tr" | "en" | "ar"))
    .map(([, val]) => val);

  const resolvedImage = image
    ? image.startsWith("http")
      ? image
      : `${url}${image.startsWith("/") ? image : `/${image}`}`
    : `${url}${localizedPath(lang, "/opengraph-image")}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: buildAlternates(lang, path, noIndex ? [] : indexedLocales),
    openGraph: {
      type,
      locale: ogLocale,
      alternateLocale,
      url: pageUrl,
      siteName: "Halil Çetin Saç Ekim Merkezi - Gaziantep",
      title,
      description,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: imageAlt || title,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function knowledgeGraphJsonLd(content: SiteContent, lang: string = "tr") {
  const url = siteUrl();
  const inLanguage = lang === "en" ? "en-US" : lang === "ar" ? "ar-SA" : "tr-TR";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "MedicalBusiness", "HealthAndBeautyBusiness"],
        "@id": `${url}/#clinic`,
        name: "Halil Çetin Saç Ekim Merkezi",
        legalName: content.clinic.legalName,
        alternateName: [
          "Halil Çetin Hair Transplant",
          "Gaziantep Halil Çetin Saç Ekimi Kliniği",
          "Halil Çetin Saç Ekimi Gaziantep",
        ],
        description: content.seo.description,
        url,
        telephone: "+905321616090",
        email: content.clinic.email,
        priceRange: "₺₺",
        currenciesAccepted: "TRY, EUR, USD, GBP",
        paymentAccepted: "Cash, Credit Card, Bank Transfer",
        logo: {
          "@type": "ImageObject",
          "@id": `${url}/#logo`,
          url: `${url}/DARK-BG.png`,
          width: 400,
          height: 112,
          caption: "Halil Çetin Saç Ekim Merkezi Gaziantep",
        },
        image: [
          `${url}/sac-ekim-uzmani-halil-cetin-portre.jpg`,
          `${url}/halil-cetin-yeni-upd.jpeg`,
          `${url}/about/en-iyi-sac-ekim-merkezi-gaziantep-vip.png`,
          `${url}/halil-cetin-sac-ekimi-operasyonu.jpg`,
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Atay Plaza, Mücahitler Mah. 52062 Nolu Sk. Bina No: 2, A Blok Kat: 8 Daire: 29",
          addressLocality: "Şehitkamil",
          addressRegion: "Gaziantep",
          postalCode: "27090",
          addressCountry: "TR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 37.0748307,
          longitude: 37.3705138,
        },
        hasMap: "https://www.google.com/maps?cid=18181619494618076193",
        sameAs: [
          "https://www.instagram.com/halilcetinsacekim/",
          "https://www.google.com/maps?cid=18181619494618076193",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        medicalSpecialty: [
          "https://schema.org/PlasticSurgery",
          "https://schema.org/Dermatology",
        ],
        availableLanguage: ["tr", "en", "ar", "de"],
        founder: {
          "@id": `${url}/#person`,
        },
        areaServed: SERVED_CITIES_AND_DISTRICTS.map((area) => ({
          "@type": area.type,
          name: area.name,
          ...(area.wikidata ? { sameAs: area.wikidata } : {}),
        })),
        availableService: content.treatments.map((t) => ({
          "@type": "MedicalProcedure",
          name: t.title,
          description: t.excerpt,
          procedureType: "https://schema.org/SurgicalProcedure",
          url: `${url}${localizedPath(lang, `/tedaviler/${t.slug}`)}`,
        })),
      },
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: "Halil Çetin",
        jobTitle: content.clinic.doctorTitle || "Saç Ekim Uzmanı",
        description:
          "24 yılı aşkın klinik deneyimi ve 21.000'in üzerinde başarılı saç, sakal ve kaş ekimi operasyonu ile Gaziantep ve Güneydoğu Anadolu'nun önde gelen saç ekim uzmanı.",
        url: `${url}${localizedPath(lang, "/halil-cetin-kimdir")}`,
        image: `${url}/sac-ekim-uzmani-halil-cetin-portre.jpg`,
        worksFor: {
          "@id": `${url}/#clinic`,
        },
        knowsAbout: [
          "Gaziantep Saç Ekimi",
          "Safir FUE Saç Ekimi",
          "DHI Saç Ekimi (Choi Kalem Tekniği)",
          "Gold Saç Ekimi",
          "Tıraşsız Saç Ekimi",
          "Sakal ve Bıyık Ekimi",
          "Doğal Kaş Ekimi",
          "Kadınlarda Saç Ekimi",
          "Altın Oran Ön Saç Çizgisi Tasarımı",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: "Halil Çetin Saç Ekim Merkezi - Gaziantep",
        description: content.seo.description,
        inLanguage,
        publisher: {
          "@id": `${url}/#clinic`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${url}${localizedPath(lang, "/bilgi-bankasi")}?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function clinicJsonLd(content: SiteContent) {
  return knowledgeGraphJsonLd(content, "tr");
}

export function faqJsonLdFromItems(items: { question: string; answer: string }[]) {
  if (!items || items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function faqJsonLd(content: SiteContent) {
  return faqJsonLdFromItems(content.faqs);
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], lang: string = "tr") {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${url}${localizedPath(lang, item.path)}`,
    })),
  };
}

export function medicalProcedureJsonLd(
  treatment: Treatment,
  content: SiteContent,
  lang: string = "tr"
) {
  const url = siteUrl();
  const pageUrl = `${url}${localizedPath(lang, `/tedaviler/${treatment.slug}`)}`;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${pageUrl}#procedure`,
    name: treatment.title,
    description: treatment.description,
    url: pageUrl,
    image: treatment.image ? `${url}${treatment.image}` : `${url}/sac-ekim-uzmani-halil-cetin-portre.jpg`,
    procedureType: "https://schema.org/SurgicalProcedure",
    bodyLocation: "Scalp, Facial Hair, Eyebrows",
    howPerformed: treatment.excerpt,
    followup: "12 ay boyunca ücretsiz klinik ve online iyileşme takibi",
    preparation: "Ücretsiz trikolojik saç ve donör bölge analizi, kan tahlili ve altın oran ön saç çizgisi tasarımı",
    performer: {
      "@id": `${url}/#clinic`,
    },
  };
}

export function howToProcessJsonLd(content: SiteContent, lang: string = "tr") {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name:
      lang === "en"
        ? "6-Step Hair Transplant Process in Gaziantep"
        : lang === "ar"
        ? "مراحل زراعة الشعر في 6 خطوات في غازي عنتاب"
        : "Gaziantep Saç Ekimi Süreci: Adım Adım 6 Aşama",
    description: content.seo.description,
    totalTime: "PT7H",
    step: content.process.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
      url: `${url}${localizedPath(lang, "/surec")}#step-${step.id}`,
    })),
  };
}

export function articleMedicalJsonLd({
  slug,
  title,
  description,
  coverImage,
  publishedAt,
  updatedAt,
  category,
  lang = "tr",
}: {
  slug: string;
  title: string;
  description: string;
  coverImage?: string | null;
  publishedAt: Date;
  updatedAt: Date;
  category?: string;
  lang?: string;
}) {
  const url = siteUrl();
  const pageUrl = `${url}${localizedPath(lang, `/bilgi-bankasi/${slug}`)}`;
  const absImage = coverImage
    ? coverImage.startsWith("http")
      ? coverImage
      : `${url}${coverImage.startsWith("/") ? coverImage : `/${coverImage}`}`
    : `${url}/sac-ekimi-bilgi-bankasi-gorsel.jpg`;

  return {
    "@context": "https://schema.org",
    "@type": ["Article", "MedicalWebPage"],
    "@id": `${pageUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    headline: title,
    name: title,
    description,
    image: [absImage],
    articleSection: category || "Saç Ekimi Rehberi",
    inLanguage: lang === "en" ? "en-US" : lang === "ar" ? "ar-SA" : "tr-TR",
    datePublished: publishedAt.toISOString(),
    dateModified: updatedAt.toISOString(),
    author: {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: "Halil Çetin",
      jobTitle: "Saç Ekim Uzmanı",
      url: `${url}${localizedPath(lang, "/halil-cetin-kimdir")}`,
    },
    reviewedBy: {
      "@type": "Person",
      "@id": `${url}/#person`,
      name: "Halil Çetin",
      jobTitle: "Saç Ekim Uzmanı",
    },
    publisher: {
      "@id": `${url}/#clinic`,
    },
    about: {
      "@type": "MedicalProcedure",
      name: "Saç Ekimi (Hair Transplantation)",
    },
  };
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractFaqsFromHtml(html: string): { question: string; answer: string }[] {
  if (!html) return [];
  const faqs: { question: string; answer: string }[] = [];
  const regex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    const rawQ = stripTags(match[1]).replace(/^\d+[\.\)\-]\s*/, "");
    const rawA = stripTags(match[2]);
    if (
      (rawQ.includes("?") || rawQ.includes("؟") || /^(neden|nasıl|kaç|ne zaman|kimler|hangi)/i.test(rawQ)) &&
      rawQ.length >= 10 &&
      rawA.length >= 25
    ) {
      faqs.push({ question: rawQ, answer: rawA });
    }
  }
  return faqs.slice(0, 10);
}

export function injectHeadingIdsAndExtractToc(html: string): {
  htmlWithIds: string;
  toc: { id: string; text: string; level: 2 | 3 }[];
} {
  if (!html) return { htmlWithIds: "", toc: [] };
  const toc: { id: string; text: string; level: 2 | 3 }[] = [];
  const usedIds = new Set<string>();

  const htmlWithIds = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (full, tag: string, attrs: string, inner: string) => {
      const level = tag.toLowerCase() === "h2" ? 2 : 3;
      const text = stripTags(inner);
      if (!text) return full;

      const existingIdMatch = attrs.match(/\bid=["']([^"']+)["']/i);
      let id = existingIdMatch ? existingIdMatch[1] : slugifyTr(text) || `bolum-${toc.length + 1}`;
      if (usedIds.has(id)) {
        let n = 2;
        while (usedIds.has(`${id}-${n}`)) n++;
        id = `${id}-${n}`;
      }
      usedIds.add(id);
      toc.push({ id, text, level });

      if (existingIdMatch) return full;
      return `<${tag}${attrs} id="${id}" class="scroll-mt-28">${inner}</${tag}>`;
    }
  );

  return { htmlWithIds, toc };
}

export function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

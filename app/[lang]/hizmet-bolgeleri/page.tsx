import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Car, Clock, Hotel, MapPin, Plane } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SpecialistEeatCard } from "@/components/sections/specialist-eeat-card";
import { FaqList } from "@/components/ui/faq-list";
import { CtaSection } from "@/components/sections/cta-section";
import { buildPageMetadata, faqJsonLdFromItems, JsonLd } from "@/lib/seo";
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
      path: "/hizmet-bolgeleri",
      title: "Gaziantep & Neighboring Cities Hair Transplant Hub | VIP Access",
      description:
        "Serving Gaziantep (Şehitkamil, Şahinbey, Nizip), Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Osmaniye, Hatay, Adana, Malatya, Diyarbakır, and Mardin with VIP hair transplant packages.",
      keywords: [
        "gaziantep hair transplant clinic",
        "southeastern anatolia hair transplant",
        "kahramanmaras hair transplant",
        "sanliurfa hair transplant",
        "adana hatay hair transplant",
      ],
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/hizmet-bolgeleri",
      title: "مناطق الخدمة: زراعة الشعر في غازي عنتاب والمدن المجاورة",
      description:
        "مركز خليل جتين لزراعة الشعر في غازي عنتاب يستقبل المرضى من كلس، شانلي أورفا، كهرمان مرعش، هاتاي، أضنة، ماردين، ديار بكر وجميع المدن المجاورة مع باقات VIP.",
    });
  }

  return buildPageMetadata({
    lang,
    path: "/hizmet-bolgeleri",
    title: "Gaziantep ve Çevre İlleri Saç Ekimi Hizmet Bölgelerimiz | VIP Ulaşım",
    description:
      "Gaziantep (Şehitkamil, Şahinbey, Nizip, İslahiye) başta olmak üzere Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Osmaniye, Hatay, Adana, Malatya, Diyarbakır ve Mardin için VIP saç ekimi ulaşım ve konaklama rehberi.",
    keywords: [
      "gaziantep saç ekimi",
      "şehitkamil saç ekimi",
      "şahinbey saç ekimi",
      "kahramanmaraş saç ekimi",
      "şanlıurfa saç ekimi",
      "kilis saç ekimi",
      "adıyaman saç ekimi",
      "osmaniye saç ekimi",
      "hatay iskenderun saç ekimi",
      "adana saç ekimi",
      "diyarbakır saç ekimi",
      "mardin saç ekimi",
      "malatya saç ekimi",
    ],
  });
}

const REGIONAL_ROUTES = [
  {
    city: "Gaziantep Merkez (Şehitkamil & Şahinbey)",
    slug: "gaziantep-sac-ekimi",
    distance: "Merkez (0 – 15 km)",
    duration: "10 – 20 dk",
    route: "Mücahitler Mah. Atay Plaza (Hastaneler Bölgesi, Tramvay & Bulvar Erişimi)",
    plan: "Aynı Gün Ev İstirahati & Klinikte 1. Yıkama",
    districts: [
      { name: "Şehitkamil", slug: "gaziantep-sehitkamil-sac-ekimi" },
      { name: "Şahinbey", slug: "gaziantep-sahinbey-sac-ekimi" },
      { name: "Nizip (45 km)", slug: "nizip-sac-ekimi" },
      { name: "Oğuzeli (22 km)", slug: "oguzeli-sac-ekimi" },
      { name: "Nurdağı (62 km)", slug: "nurdagi-sac-ekimi" },
      { name: "İslahiye (88 km)", slug: "islahiye-sac-ekimi" },
    ],
  },
  {
    city: "Kilis",
    slug: "kilis-sac-ekimi",
    distance: "58 km",
    duration: "45 dk",
    route: "D-850 Gaziantep-Kilis Bölünmüş Karayolu",
    plan: "Günübirlik Geliş-Dönüş & Ertesi Gün Kontrol",
    districts: [],
  },
  {
    city: "Kahramanmaraş",
    slug: "kahramanmaras-sac-ekimi",
    distance: "78 km",
    duration: "1 saat",
    route: "D-835 Narlı – Pazarcık – Şehitkamil Aksı",
    plan: "Günübirlik Dönüş veya 1 Gece VIP Otel",
    districts: [
      { name: "Onikişubat", slug: "onikisubat-sac-ekimi" },
      { name: "Elbistan", slug: "elbistan-sac-ekimi" },
    ],
  },
  {
    city: "Osmaniye",
    slug: "osmaniye-sac-ekimi",
    distance: "126 km",
    duration: "1 saat 15 dk",
    route: "O-52 (TAG Otoyolu) Kesintisiz Otoyol Bağlantısı",
    plan: "Günübirlik Dönüş veya 1 Gece VIP Otel",
    districts: [
      { name: "Kadirli", slug: "kadirli-sac-ekimi" },
      { name: "Düziçi", slug: "duzici-sac-ekimi" },
    ],
  },
  {
    city: "Şanlıurfa",
    slug: "sanliurfa-sac-ekimi",
    distance: "142 km",
    duration: "1 saat 30 dk",
    route: "O-52 Gaziantep-Şanlıurfa Otoyolu (Birecik – Nizip Hattı)",
    plan: "Günübirlik Dönüş veya 1 Gece VIP Konaklama",
    districts: [
      { name: "Karaköprü", slug: "urfa-karakopru-sac-ekimi" },
      { name: "Birecik (60 km)", slug: "birecik-sac-ekimi" },
      { name: "Siverek", slug: "siverek-sac-ekimi" },
      { name: "Viranşehir", slug: "viransehir-sac-ekimi" },
    ],
  },
  {
    city: "Adıyaman",
    slug: "adiyaman-sac-ekimi",
    distance: "152 km",
    duration: "1 saat 50 dk",
    route: "D-360 Gölbaşı – Besni – Araban / Narlı Bağlantısı",
    plan: "Günübirlik veya 1 Gece VIP Konaklama",
    districts: [
      { name: "Besni (95 km)", slug: "besni-sac-ekimi" },
      { name: "Kahta", slug: "kahta-sac-ekimi" },
    ],
  },
  {
    city: "Hatay (Antakya & İskenderun)",
    slug: "hatay-sac-ekimi",
    distance: "185 – 195 km",
    duration: "2 saat",
    route: "Hassa-Nurdağı D-825 veya İskenderun O-52 TAG Otoyolu",
    plan: "1 Gece VIP Otel Konaklamalı Paket Önerilir",
    districts: [
      { name: "İskenderun", slug: "iskenderun-sac-ekimi" },
      { name: "Antakya", slug: "antakya-sac-ekimi" },
    ],
  },
  {
    city: "Adana & Mersin",
    slug: "adana-sac-ekimi",
    distance: "212 – 280 km",
    duration: "2 saat 10 dk",
    route: "O-52 TAG Otoyolu Üzerinden Doğrudan Şehitkamil Çıkışı",
    plan: "1 Gece VIP Otel & Ertesi Gün İlk Yıkama",
    districts: [{ name: "Mersin", slug: "mersin-sac-ekimi" }],
  },
  {
    city: "Malatya & Elazığ",
    slug: "malatya-sac-ekimi",
    distance: "235 – 330 km",
    duration: "2 saat 45 dk",
    route: "Gölbaşı – Pazarcık D-850 Karayolu",
    plan: "VIP Otel Konaklamalı + İlk Yıkama Dahil Paket",
    districts: [{ name: "Elazığ", slug: "elazig-sac-ekimi" }],
  },
  {
    city: "Diyarbakır",
    slug: "diyarbakir-sac-ekimi",
    distance: "315 km",
    duration: "3 saat 15 dk",
    route: "Şanlıurfa – Siverek O-52 / D-885 Aksı",
    plan: "1–2 Gece VIP Otel + Transfer Dahil Paket",
    districts: [
      { name: "Kayapınar", slug: "diyarbakir-kayapinar-sac-ekimi" },
      { name: "Yenişehir", slug: "diyarbakir-yenisehir-sac-ekimi" },
      { name: "Bağlar", slug: "baglar-sac-ekimi" },
    ],
  },
  {
    city: "Mardin, Batman & Şırnak",
    slug: "mardin-sac-ekimi",
    distance: "330 – 450 km",
    duration: "3 saat 30 dk+",
    route: "O-52 Otoyolu & Kızıltepe – Viranşehir – Şanlıurfa Hattı",
    plan: "VIP Otel Konaklaması + Havalimanı/Otogar Karşılama",
    districts: [
      { name: "Kızıltepe", slug: "kiziltepe-sac-ekimi" },
      { name: "Midyat", slug: "midyat-sac-ekimi" },
      { name: "Nusaybin", slug: "nusaybin-sac-ekimi" },
      { name: "Batman", slug: "batman-sac-ekimi" },
      { name: "Kozluk", slug: "kozluk-sac-ekimi" },
      { name: "Şırnak", slug: "sirnak-sac-ekimi" },
      { name: "Cizre", slug: "cizre-sac-ekimi" },
      { name: "Silopi", slug: "silopi-sac-ekimi" },
    ],
  },
];

export default async function ServiceAreasHubPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);
  const isTr = lang !== "en" && lang !== "ar";

  const regionalFaqs = [
    {
      id: "rf1",
      question: "Çevre illerden (Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Hatay) saç ekimine aynı gün gidip dönebilir miyim?",
      answer:
        "Evet. Kilis (45 dk), Kahramanmaraş (1 saat), Osmaniye (1 saat 15 dk), Şanlıurfa (1.5 saat) ve Adıyaman (1 saat 50 dk) gibi yakın illerimizden sabah kliniğimize gelerek Safir FUE veya DHI operasyonunuzu tamamlayıp aynı akşam refakatçinizle veya VIP transferimizle evinize dönebilirsiniz.",
    },
    {
      id: "rf2",
      question: "Diyarbakır, Mardin, Malatya, Adana veya yurt dışından gelen hastalar için otel ve havalimanı transferi var mı?",
      answer:
        "Evet. 2 saatin üzerindeki şehirlerden ve Avrupa/Orta Doğu'dan Gaziantep Havalimanı (GZT) veya otogara gelen hastalarımız VIP araçla karşılanır, kliniğimize yürüme mesafesindeki anlaşmalı 4 ve 5 yıldızlı otellerde konaklar ve ertesi gün pansuman/ilk yıkama kontrolü yapılarak uğurlanır.",
    },
    {
      id: "rf3",
      question: "Operasyon sonrası kontroller için her ay Gaziantep'e gelmem gerekir mi?",
      answer:
        "Hayır. İlk yıkama ve 10. gün kabuk dökümü eğitimini size detaylı kitimizle veriyor; 1., 3., 6. ve 12. ay kontrollerinizi WhatsApp üzerinden yüksek çözünürlüklü fotoğraf/video takibiyle bizzat Halil Çetin gözetiminde yürütüyoruz. Yolunuz Gaziantep'e düştüğünde ücretsiz klinik kontrol ve PRP desteğinden de yararlanabilirsiniz.",
    },
    {
      id: "rf4",
      question: "Kliniğiniz Gaziantep'in tam olarak hangi bölgesinde yer alıyor?",
      answer:
        "Merkezimiz Gaziantep'in en merkezi sağlık ve ulaşım üssü olan Şehitkamil Mücahitler Mahallesi (Hastaneler Bölgesi) Atay Plaza A Blok Kat: 8 Daire: 29 adresindedir. O-52 TAG Otoyolu Kuzey/Batı gişelerinden 10 dakikada, Gaziantep Havalimanı'ndan 25 dakikada doğrudan ulaşılır.",
    },
  ];

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd data={faqJsonLdFromItems(regionalFaqs)} />

      <article className="mx-auto max-w-6xl px-5 pt-32 pb-24">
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
                  ? "Service Areas & Regional VIP Access"
                  : lang === "ar"
                  ? "مناطق الخدمة في غازي عنتاب والمدن المجاورة"
                  : "Gaziantep ve Çevre İlleri Hizmet Bölgelerimiz",
              path: "/hizmet-bolgeleri",
            },
          ]}
        />

        <header className="mt-8 max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-gold uppercase">
            {lang === "en"
              ? "SOUTHEASTERN & MEDITERRANEAN TURKEY HAIR TRANSPLANT HUB"
              : lang === "ar"
              ? "المركز الإقليمي لزراعة الشعر في غازي عنتاب وجنوب شرق الأناضول"
              : "GÜNEYDOĞU VE DOĞU AKDENİZ'İN SAÇ EKİM ÜSSÜ"}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl md:text-7xl leading-[1.05]">
            {lang === "en"
              ? "Gaziantep & Neighboring Provinces VIP Hair Transplant Guide"
              : lang === "ar"
              ? "زراعة الشعر في غازي عنتاب والمدن المجاورة — دليل الوصول والإقامة"
              : "Gaziantep ve Çevre İlleri Saç Ekimi Merkezi"}
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted">
            {isTr
              ? "24+ yıllık klinik deneyim ve 21.000+ başarılı operasyonla Şehitkamil / Gaziantep'te hizmet veren Halil Çetin Saç Ekim Merkezi; uçak aktarmalarına gerek kalmadan Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Osmaniye, Hatay, Adana, Malatya, Diyarbakır ve Mardin'den gelen danışanlarımıza aynı gün ulaşım veya VIP otel konaklamalı Safir FUE, DHI ve Gold saç ekimi ayrıcalığı sunar."
              : "Located in Şehitkamil Medical District, Gaziantep, Halil Çetin Hair Transplant Clinic welcomes patients across 15+ surrounding provinces and international flights via Gaziantep Airport (GZT)."}
          </p>
        </header>

        {/* 4 VIP Logistics Pillars */}
        <section className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-line bg-card p-6">
            <MapPin className="text-gold" size={22} aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-foreground">
              {isTr ? "Şehitkamil Merkez" : "Şehitkamil Medical Hub"}
            </h2>
            <p className="mt-2 text-xs leading-6 text-muted">
              {isTr
                ? "Mücahitler Mah. Atay Plaza Kat:8 — Gaziantep Hastaneler Bölgesi'nin tam kalbinde otoparklı VIP ulaşım."
                : "Atay Plaza Floor 8, Mücahitler Medical District, Şehitkamil / Gaziantep."}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <Car className="text-gold" size={22} aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-foreground">
              {isTr ? "O-52 Otoyol Erişimi" : "Direct Highway Access"}
            </h2>
            <p className="mt-2 text-xs leading-6 text-muted">
              {isTr
                ? "Şanlıurfa, Osmaniye, Adana, Hatay ve Kahramanmaraş otoyol gişelerinden 10 dakikada şehir trafiğine takılmadan erişim."
                : "10 minutes from O-52 highway exits connecting Adana, Osmaniye, Şanlıurfa, and Mardin."}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <Plane className="text-gold" size={22} aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-foreground">
              {isTr ? "GZT Havalimanı 25 Dk" : "GZT Airport Transfer"}
            </h2>
            <p className="mt-2 text-xs leading-6 text-muted">
              {isTr
                ? "Gaziantep Havalimanı (GZT) ve Şehirlerarası Otogar'dan gelen misafirlerimiz için özel VIP karşılama ve transfer."
                : "25-minute VIP transfer from Gaziantep International Airport (GZT)."}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6">
            <Hotel className="text-gold" size={22} aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-foreground">
              {isTr ? "VIP Otel & 12 Ay Takip" : "VIP Hotel & 12m Care"}
            </h2>
            <p className="mt-2 text-xs leading-6 text-muted">
              {isTr
                ? "Kliniğimize komşu prestijli otellerde konaklama, klinikte ilk yıkama ve WhatsApp üzerinden 12 ay kesintisiz takip."
                : "4-5 star hotel stay next to the clinic plus 12 months of remote & in-clinic follow-up."}
            </p>
          </div>
        </section>

        {/* Distance & Route Matrix Table */}
        <section className="mt-20">
          <h2 className="font-display text-3xl sm:text-4xl text-foreground">
            {isTr
              ? "İllere Göre Gaziantep Kliniğimize Mesafe, Süre ve Operasyon Planı"
              : "Regional Distance, Travel Duration & Clinical Schedule Matrix"}
          </h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-muted leading-relaxed">
            {isTr
              ? "Bulunduğunuz şehre tıklayarak o il ve ilçelerine özel hazırladığımız ulaşım, konaklama, iklim bazlı bakım ve 2026 saç ekimi rehberine ulaşabilirsiniz."
              : "Select your city below to view dedicated travel logistics, recommended techniques, and VIP package details."}
          </p>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-line bg-background/70 text-xs uppercase tracking-wider text-gold">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Şehir & İlçeler" : "City & Districts"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Mesafe" : "Distance"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Ulaşım Süresi" : "Travel Time"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Önerilen Güzergah" : "Main Route"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Operasyon Protokolü" : "Protocol"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                {REGIONAL_ROUTES.map((row) => (
                  <tr key={row.slug} className="hover:bg-background/40 transition-colors align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-foreground">
                      <Link
                        href={localizedPath(lang, `/bilgi-bankasi/${row.slug}`)}
                        className="inline-flex items-center gap-1 text-gold hover:underline font-semibold"
                      >
                        {row.city}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                      {row.districts.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {row.districts.map((d) => (
                            <Link
                              key={d.slug}
                              href={localizedPath(lang, `/bilgi-bankasi/${d.slug}`)}
                              className="rounded-md border border-line bg-background/70 px-2 py-0.5 text-[11px] font-normal text-muted hover:border-gold/50 hover:text-gold transition-colors"
                            >
                              {d.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </th>
                    <td className="px-5 py-4 whitespace-nowrap">{row.distance}</td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-foreground/90">
                        <Clock size={13} className="text-gold" aria-hidden="true" />
                        {row.duration}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed">{row.route}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-foreground/85">
                      {row.plan}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <SpecialistEeatCard content={content} lang={lang} />

        {isTr && (
          <section className="mt-20">
            <h2 className="font-display text-3xl sm:text-4xl text-foreground">
              Şehir Dışı Saç Ekimi Hakkında Sık Sorulan Sorular
            </h2>
            <div className="mt-8">
              <FaqList items={regionalFaqs} />
            </div>
          </section>
        )}
      </article>

      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { GraftCalculator } from "@/components/sections/graft-calculator";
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
      path: "/sac-ekimi-fiyatlari",
      title: "Gaziantep Hair Transplant Cost 2026 & Graft Calculator",
      description:
        "2026 Gaziantep hair transplant prices, interactive graft calculator, Sapphire FUE vs DHI vs Gold FUE cost factors, and all-inclusive VIP hotel & transfer packages.",
      keywords: [
        "gaziantep hair transplant cost 2026",
        "hair transplant prices turkey gaziantep",
        "graft calculator hair transplant",
        "sapphire fue cost gaziantep",
        "dhi hair transplant price",
      ],
    });
  }

  if (lang === "ar") {
    return buildPageMetadata({
      lang,
      path: "/sac-ekimi-fiyatlari",
      title: "أسعار زراعة الشعر في غازي عنتاب 2026 وحاسبة البصيلات",
      description:
        "تعرف على تكلفة زراعة الشعر في غازي عنتاب لعام 2026، حاسبة عدد البصيلات التفاعلية، ومقارنة تقنيات السفير FUE و DHI والباقات الشاملة للإقامة والتوصيل.",
      keywords: [
        "أسعار زراعة الشعر في غازي عنتاب 2026",
        "تكلفة زراعة الشعر تركيا غازي عنتاب",
        "حاسبة بصيلات الشعر",
      ],
    });
  }

  return buildPageMetadata({
    lang,
    path: "/sac-ekimi-fiyatlari",
    title: "Gaziantep Saç Ekimi Fiyatları 2026 – 2027 & Greft Hesaplama",
    description:
      "2026 – 2027 Gaziantep saç ekimi fiyatları ne kadar? Safir FUE, DHI Choi Pen, Gold ve tıraşsız saç ekimi ücret kriterleri, interaktif greft hesaplama aracı ve çevre illere özel VIP paketler.",
    keywords: [
      "gaziantep saç ekimi fiyatları",
      "gaziantep saç ekimi fiyatları 2026",
      "gaziantep saç ekimi fiyatları 2027",
      "3000 greft saç ekimi fiyatı gaziantep",
      "4000 greft saç ekimi fiyatı",
      "5000 greft saç ekimi fiyatı",
      "safir fue saç ekimi fiyatları gaziantep",
      "dhi saç ekimi fiyatları gaziantep",
      "iğnesiz saç ekimi gaziantep",
      "greft hesaplama",
    ],
  });
}

export default async function PricingAndGraftPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);

  const pricingFaqs =
    lang === "en"
      ? [
          {
            id: "pf1",
            question: "How are 2026 Gaziantep hair transplant prices determined?",
            answer:
              "In our Gaziantep VIP clinic, pricing is determined per personalised surgical protocol rather than misleading per-graft hidden fees. Key factors include the selected method (Sapphire FUE, DHI Choi Pen, Gold FUE, or Unshaven DHI), single-use medical tip requirements, donor capacity, and whether out-of-town VIP hotel accommodation is needed.",
          },
          {
            id: "pf2",
            question: "Does 3,000 grafts vs 4,500 grafts change the package price?",
            answer:
              "We apply a maximum-safe-graft policy in a single session without inflating graft numbers or charging surprise per-graft surcharges on operation day. Your exact plan is finalized during your free hair analysis with Specialist Halil Çetin.",
          },
          {
            id: "pf3",
            question: "What is included in the VIP package for patients coming from neighboring cities or abroad?",
            answer:
              "Our VIP package covers pre-op blood tests, trichological analysis, maximum-graft Sapphire FUE or DHI surgery, post-op medication & care shampoo set, first clinical wash, 12-month follow-up, plus hotel accommodation and airport/terminal transfers for out-of-town guests.",
          },
          {
            id: "pf4",
            question: "Why is Sapphire FUE or DHI priced differently?",
            answer:
              "DHI uses multiple single-use sterile Choi Implanter pens and a larger micro-surgical team to implant without pre-opening channels (ideal for unshaven & densification cases), whereas Sapphire FUE uses genuine single-patient sapphire blades for high-graft coverage.",
          },
        ]
      : lang === "ar"
      ? [
          {
            id: "pf1",
            question: "كيف يتم تحديد أسعار زراعة الشعر في غازي عنتاب لعام 2026؟",
            answer:
              "يتم تحديد التكلفة في عيادة خليل جتين بناءً على التقنية المستخدمة (السفير FUE أو أقلام تشوي DHI أو التقنية الذهبية)، ومساحة الصلع، وباقة الإقامة والتوصيل للقادمين من خارج غازي عنتاب دون أي رسوم مخفية لكل بصيلة.",
          },
          {
            id: "pf2",
            question: "ماذا تشمل باقة VIP الشاملة للمرضى القادمين من خارج المدينة؟",
            answer:
              "تشمل التحاليل الطبية، تخطيط خط الجبهة بالنسبة الذهبية، العملية بأقصى عدد آمن من البصيلات، حقيبة الأدوية والعناية، الغسيل الأول في العيادة، الإقامة الفندقية والاستقبال من مطار غازي عنتاب ومتابعة لمدة 12 شهراً.",
          },
        ]
      : [
          {
            id: "pf1",
            question: "2026 Gaziantep saç ekimi fiyatları neye göre belirlenir?",
            answer:
              "Gaziantep saç ekimi fiyatları; uygulanacak mikro-cerrahi tekniğe (Safir FUE, DHI Choi Kalem Tekniği, Gold Saç Ekimi veya Tıraşsız DHI), operasyonun tek kullanımlık medikal sarf malzemelerine (gerçek safir uç veya çoklu Choi implanter kalemleri), dökülme açıklığının evresine ve şehir dışından gelen hastalarımız için VIP otel + transfer ihtiyacına göre kişiye özel belirlenir.",
          },
          {
            id: "pf2",
            question: "3.000 greft ile 5.000 greft arasında sürpriz fiyat farkı çıkar mı?",
            answer:
              "Halil Çetin Saç Ekim Merkezi'nde yanıltıcı 'greft başı ek ücret' politikası uygulanmaz. Donör bölgenizin sağlığını bozmadan tek seansta alınabilecek maksimum güvenli greft sayısı planlanır ve ücretsiz ön analizde size net, şeffaf protokol bütçesi sunulur.",
          },
          {
            id: "pf3",
            question: "DHI saç ekimi neden klasik FUE'ye göre farklı maliyetlendirilir?",
            answer:
              "DHI (Direct Hair Implantation) yönteminde her hasta için tek kullanımlık çok sayıda steril Choi Implanter kalem ucu açılır ve köklerin bekleme süresini sıfıra indirmek için daha geniş bir uzman ekip eş zamanlı çalışır. Özellikle tıraşsız saç ekimi ve sıklaştırma vakalarında tercih edilir.",
          },
          {
            id: "pf4",
            question: "Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman veya Hatay'dan gelenler için fiyatlara konaklama dahil mi?",
            answer:
              "Kilis, Kahramanmaraş, Osmaniye ve Şanlıurfa gibi 45–90 dakikalık komşu illerden gelen danışanlarımız dilerse aynı gün evlerine dönebilir; dilerse Diyarbakır, Mardin, Malatya, Adana ve yurt dışından gelen hastalarımız gibi VIP otel konaklamalı ve transferli paketlerimizden faydalanabilir.",
          },
          {
            id: "pf5",
            question: "Sağlık Bakanlığı yönetmeliği gereği neden web sitesinde sabit rakam yazılmıyor?",
            answer:
              "Türkiye Cumhuriyeti Sağlık Bakanlığı sağlık hizmetlerinde tanıtım ve bilgilendirme yönetmeliği uyarınca sağlık kuruluşlarının web sitelerinde herkese açık sabit işlem fiyatı ilan etmesi yasaktır. Ayrıca her hastanın donör kapasitesi ve tekniği farklı olduğundan, WhatsApp üzerinden 3 açıdan fotoğraf göndererek 5 dakika içinde ücretsiz net fiyat ve greft planınızı öğrenebilirsiniz.",
          },
        ];

  const isTr = lang !== "en" && lang !== "ar";

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd data={faqJsonLdFromItems(pricingFaqs)} />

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
                  ? "Hair Transplant Cost & Graft Calculator"
                  : lang === "ar"
                  ? "أسعار زراعة الشعر وحاسبة البصيلات"
                  : "Saç Ekimi Fiyatları 2026 & Greft Hesaplama",
              path: "/sac-ekimi-fiyatlari",
            },
          ]}
        />

        <header className="mt-8 max-w-3xl">
          <p className="text-xs tracking-[0.28em] text-gold uppercase">
            {lang === "en"
              ? "GAZIANTEP · 2026 TRANSPARENT CLINICAL PLANNING"
              : lang === "ar"
              ? "غازي عنتاب · تخطيط شفاف لعام 2026"
              : "GAZİANTEP · 2026 ŞEFFAF KLİNİK PLANLAMA"}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl md:text-7xl leading-[1.05]">
            {lang === "en"
              ? "Gaziantep Hair Transplant Cost 2026–2027 & Graft Calculator"
              : lang === "ar"
              ? "أسعار زراعة الشعر في غازي عنتاب 2026–2027 وحاسبة البصيلات"
              : "Gaziantep Saç Ekimi Fiyatları 2026 – 2027 ve Greft Hesaplama"}
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted">
            {lang === "en"
              ? "At Halil Çetin VIP Hair Transplant Center in Şehitkamil, Gaziantep, every procedure is planned around donor preservation, maximum graft survival, and single-patient sterile instruments—never factory-style packages."
              : lang === "ar"
              ? "في مركز خليل جتين لزراعة الشعر في شهيت كامل بغازي عنتاب، يتم التخطيط لكل عملية بشكل فردي وفق كثافة المنطقة المانحة والتقنية الأنسب لتحقيق خط شعر طبيعي يدوم مدى الحياة."
              : "Gaziantep Şehitkamil'deki VIP merkezimizde saç ekimi bütçesi; 'seri üretim paket' mantığıyla değil, donör bölge kapasitenize, ihtiyaç duyulan greft yoğunluğuna ve seçilen mikro-cerrahi tekniğe (Safir FUE, DHI, Gold veya Tıraşsız Ekim) göre şeffaf biçimde planlanır."}
          </p>
        </header>

        <section className="mt-14" aria-label="Greft Hesaplama">
          <GraftCalculator whatsapp={content.clinic.whatsapp} lang={lang} />
        </section>

        {/* Technique & Protocol Comparison Table */}
        <section className="mt-20">
          <h2 className="font-display text-3xl sm:text-4xl text-foreground">
            {lang === "en"
              ? "2026 Hair Transplant Techniques & Cost Factor Comparison"
              : lang === "ar"
              ? "مقارنة تقنيات زراعة الشعر لعام 2026"
              : "2026 Saç Ekimi Yöntemleri ve Maliyet Etkisi Karşılaştırması"}
          </h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-muted leading-relaxed">
            {isTr
              ? "Aşağıdaki karşılaştırma tablosu, Gaziantep saç ekimi kliniğimizde uygulanan tekniklerin tek seans greft kapasitesini, iyileşme süresini ve maliyet yapısını belirleyen medikal donanım farklarını özetlemektedir."
              : "Compare single-session graft capacities, medical instrumentation, shaving requirements, and recovery timelines across our Gaziantep clinical protocols."}
          </p>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-line bg-background/70 text-xs uppercase tracking-wider text-gold">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Ekim Tekniği" : "Technique"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Tek Seans Kapasite" : "Grafts / Session"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "Tıraş Durumu" : "Shaving"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "İyileşme Süresi" : "Recovery"}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    {isTr ? "İdeal Hasta Profili" : "Best For"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-muted">
                <tr className="hover:bg-background/40 transition-colors">
                  <th scope="row" className="px-5 py-4 font-medium text-foreground">
                    <Link
                      href={localizedPath(lang, "/tedaviler/safir-fue")}
                      className="text-gold hover:underline"
                    >
                      Safir FUE Saç Ekimi
                    </Link>
                  </th>
                  <td className="px-5 py-4">3.000 – 5.500 Greft</td>
                  <td className="px-5 py-4">{isTr ? "Standart / Bölgesel" : "Standard"}</td>
                  <td className="px-5 py-4">{isTr ? "7 – 9 Gün" : "7 – 9 Days"}</td>
                  <td className="px-5 py-4">
                    {isTr
                      ? "Geniş alın ve tepe açıklığı, maksimum greft yoğunluğu"
                      : "Wide frontal & crown loss, high graft volume"}
                  </td>
                </tr>
                <tr className="hover:bg-background/40 transition-colors">
                  <th scope="row" className="px-5 py-4 font-medium text-foreground">
                    <Link
                      href={localizedPath(lang, "/tedaviler/dhi-sac-ekimi")}
                      className="text-gold hover:underline"
                    >
                      DHI Saç Ekimi (Choi Pen)
                    </Link>
                  </th>
                  <td className="px-5 py-4">2.000 – 3.800 Greft</td>
                  <td className="px-5 py-4">{isTr ? "Tıraşsız / Pencere Tıraş" : "Unshaven Option"}</td>
                  <td className="px-5 py-4">{isTr ? "5 – 7 Gün" : "5 – 7 Days"}</td>
                  <td className="px-5 py-4">
                    {isTr
                      ? "Mevcut saç arasına sıklaştırma, ön hat hassasiyeti"
                      : "Densification between existing hair, precision hairline"}
                  </td>
                </tr>
                <tr className="hover:bg-background/40 transition-colors">
                  <th scope="row" className="px-5 py-4 font-medium text-foreground">
                    <Link
                      href={localizedPath(lang, "/tedaviler/gold-sac-ekimi")}
                      className="text-gold hover:underline"
                    >
                      Gold Saç Ekimi (Altın Uç)
                    </Link>
                  </th>
                  <td className="px-5 py-4">3.000 – 5.000 Greft</td>
                  <td className="px-5 py-4">{isTr ? "Kişiye Özel" : "Custom"}</td>
                  <td className="px-5 py-4">{isTr ? "5 – 7 Gün (Minimum Ödem)" : "5 – 7 Days"}</td>
                  <td className="px-5 py-4">
                    {isTr
                      ? "Hassas/alerjik cilt yapısı, ultra hızlı doku iyileşmesi"
                      : "Sensitive scalp, minimal edema & rapid healing"}
                  </td>
                </tr>
                <tr className="hover:bg-background/40 transition-colors">
                  <th scope="row" className="px-5 py-4 font-medium text-foreground">
                    <Link
                      href={localizedPath(lang, "/tedaviler/tirassiz-sac-ekimi")}
                      className="text-gold hover:underline"
                    >
                      {isTr ? "Tıraşsız Saç Ekimi" : "Unshaven Hair Transplant"}
                    </Link>
                  </th>
                  <td className="px-5 py-4">1.500 – 3.000 Greft</td>
                  <td className="px-5 py-4">{isTr ? "Tamamen Tıraşsız" : "Zero Shave"}</td>
                  <td className="px-5 py-4">{isTr ? "5 – 6 Gün" : "5 – 6 Days"}</td>
                  <td className="px-5 py-4">
                    {isTr
                      ? "İş hayatına ara veremeyen yöneticiler, kamu personeli ve kadınlar"
                      : "Executives, professionals & women"}
                  </td>
                </tr>
                <tr className="hover:bg-background/40 transition-colors">
                  <th scope="row" className="px-5 py-4 font-medium text-foreground">
                    <Link
                      href={localizedPath(lang, "/tedaviler/sakal-ekimi")}
                      className="text-gold hover:underline"
                    >
                      {isTr ? "Sakal, Bıyık & Kaş Ekimi" : "Beard & Eyebrow Transplant"}
                    </Link>
                  </th>
                  <td className="px-5 py-4">400 – 2.500 Greft</td>
                  <td className="px-5 py-4">{isTr ? "Ensede Mikro Alım" : "Micro Donor Window"}</td>
                  <td className="px-5 py-4">{isTr ? "5 – 7 Gün" : "5 – 7 Days"}</td>
                  <td className="px-5 py-4">
                    {isTr
                      ? "Köselik, bölgesel sakal boşluğu, yara izi ve doğal kaş kontürü"
                      : "Patchy beard, scar coverage & eyebrow shaping"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Factors & Regional VIP Packages */}
        {isTr && (
          <section className="mt-20 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-card p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                <ShieldCheck size={22} aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-3xl text-foreground">
                Merdiven Altı Ucuz Ekim Riskine Karşı Klinik Güvence
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Gaziantep saç ekimi araştırmalarında fiyatı piyasa ortalamasının çok altında tutan yerlerde genellikle tek kullanımlık safir ve Choi uçlar birden fazla hastada kullanılmakta, donör bölge aşırı alımla (over-harvesting) kalıcı hasara uğratılmaktadır.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-foreground/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>Her hasta için paketi operasyon sabahı açılan tek kullanımlık steril Safir & Choi uçlar</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>24+ yıllık deneyimle donör bölgede iz ve seyrelme bırakmayan homojen mikro alım</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="text-gold shrink-0 mt-1" aria-hidden="true" />
                  <span>Özel hipotermik greft saklama solüsyonları ile %98&apos;in üzerinde kök tutunma başarısı</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-card p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                  <MapPin size={22} aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-3xl text-foreground">
                  Gaziantep & Çevre İller VIP Paket Avantajı
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">
                  İstanbul veya Ankara uçuşlarıyla zaman ve ek bütçe harcamadan; <strong>Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Osmaniye, Hatay, Adana, Malatya, Diyarbakır ve Mardin</strong>&apos;den 45 dakika ila 3 saat içinde Şehitkamil Mücahitler Mahallesi (Hastaneler Bölgesi) Atay Plaza&apos;daki VIP merkezimize ulaşabilirsiniz.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { label: "Gaziantep Saç Ekimi", slug: "gaziantep-sac-ekimi" },
                    { label: "Kahramanmaraş", slug: "kahramanmaras-sac-ekimi" },
                    { label: "Şanlıurfa", slug: "sanliurfa-sac-ekimi" },
                    { label: "Kilis", slug: "kilis-sac-ekimi" },
                    { label: "Adıyaman", slug: "adiyaman-sac-ekimi" },
                    { label: "Osmaniye", slug: "osmaniye-sac-ekimi" },
                    { label: "Hatay & İskenderun", slug: "hatay-sac-ekimi" },
                    { label: "Adana", slug: "adana-sac-ekimi" },
                    { label: "Diyarbakır", slug: "diyarbakir-sac-ekimi" },
                    { label: "Mardin", slug: "mardin-sac-ekimi" },
                  ].map((city) => (
                    <Link
                      key={city.slug}
                      href={localizedPath(lang, `/bilgi-bankasi/${city.slug}`)}
                      className="rounded-full border border-line bg-background px-3 py-1 text-xs text-muted hover:border-gold/50 hover:text-gold transition-colors"
                    >
                      {city.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href={localizedPath(lang, "/hizmet-bolgeleri")}
                  className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
                >
                  Tüm Çevre İller Mesafe & VIP Ulaşım Rehberini İncele
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        )}

        <SpecialistEeatCard content={content} lang={lang} />

        {/* Pricing FAQs */}
        <section className="mt-20">
          <h2 className="font-display text-3xl sm:text-4xl text-foreground">
            {lang === "en"
              ? "Frequently Asked Questions About Hair Transplant Cost"
              : lang === "ar"
              ? "الأسئلة الشائعة حول تكلفة زراعة الشعر"
              : "Gaziantep Saç Ekimi Fiyatları Hakkında Sık Sorulan Sorular"}
          </h2>
          <div className="mt-8">
            <FaqList items={pricingFaqs} />
          </div>
        </section>
      </article>

      <CtaSection content={content} lang={lang} />
    </SiteShell>
  );
}

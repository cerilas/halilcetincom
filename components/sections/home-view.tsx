import Link from "next/link";
import Image from "next/image";
import { unstable_cache } from "next/cache";
import {
  ArrowUpRight,
  Calculator,
  MapPin,
  ShieldCheck,
  BookOpen,
  Car,
  Hotel,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import type { SiteContent } from "@/lib/types";
import { localizedPath } from "@/lib/utils";
import { prisma } from "@/lib/db";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { PinCard } from "@/components/ui/pin-card";
import { HeroScrollSequence } from "@/components/sections/hero-scroll-sequence";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { GoldSection } from "@/components/sections/gold-section";
import { ReelsGallery } from "@/components/sections/reels-gallery";
import { ResultsGallery } from "@/components/sections/results-gallery";
import { ProcessRail } from "@/components/sections/process-rail";
import { FaqList } from "@/components/ui/faq-list";

const FEATURED_PILLAR_SLUGS = [
  "gaziantep-sac-ekimi",
  "sac-ekimi-fiyatlari-2026-ne-kadar",
  "gaziantep-en-iyi-sac-ekim-merkezi-nasil-secilir",
  "fue-mi-yoksa-dhi-sac-ekimi-mi-daha-iyi",
  "tirassiz-sac-ekimi-mumkun-mu-kimlere-yapilir",
  "sac-ekiminde-greft-hesaplama-nasil-yapilir",
];

type FeaturedArticleItem = {
  slug: string;
  title: string;
  titleEn: string | null;
  titleAr: string | null;
  metaDescription: string | null;
  metaDescriptionEn: string | null;
  metaDescriptionAr: string | null;
  category: string;
};

const FALLBACK_FEATURED_ARTICLES: FeaturedArticleItem[] = [
  {
    slug: "gaziantep-sac-ekimi",
    title: "Gaziantep Saç Ekimi Rehberi: Safir FUE, DHI, Gold Tekniği ve Fiyatlar",
    titleEn: "Gaziantep Hair Transplant Guide: Sapphire FUE, DHI, Gold FUE & Costs",
    titleAr: "دليل زراعة الشعر في غازي عنتاب: سفير FUE و DHI والأسعار",
    metaDescription:
      "Gaziantep Şehitkamil'de 24+ yıl deneyim ve 21.000+ operasyonla Safir FUE, DHI Choi Pen, Gold ve Tıraşsız Saç Ekimi rehberi ve ücretsiz analiz.",
    metaDescriptionEn:
      "Complete guide to Sapphire FUE, DHI Choi Pen, and Gold Hair Transplant at Halil Çetin VIP Clinic in Şehitkamil, Gaziantep.",
    metaDescriptionAr:
      "دليل شامل لزراعة الشعر في غازي عنتاب بتقنيات السفير FUE وأقلام تشوي DHI في عيادة خليل جتين.",
    category: "Bölgesel SEO",
  },
  {
    slug: "sac-ekimi-fiyatlari-2026-ne-kadar",
    title: "Saç Ekimi Fiyatları 2026 – 2027 Ne Kadar? Greft ve Teknik Rehberi",
    titleEn: "How Much Does a Hair Transplant Cost in 2026–2027?",
    titleAr: "كم تكلفة زراعة الشعر في 2026–2027؟",
    metaDescription:
      "Gaziantep saç ekimi fiyatları neye göre belirlenir? Safir FUE, DHI, Gold ve tıraşsız saç ekimi maliyet kriterleri.",
    metaDescriptionEn:
      "Transparent breakdown of Sapphire FUE, DHI Choi Pen, and Gold FUE pricing factors in Gaziantep.",
    metaDescriptionAr:
      "تفاصيل تحديد تكلفة زراعة الشعر في غازي عنتاب حسب عدد البصيلات والتقنية.",
    category: "Maliyet ve Planlama",
  },
  {
    slug: "gaziantep-en-iyi-sac-ekim-merkezi-nasil-secilir",
    title: "Gaziantep En İyi Saç Ekim Merkezi Nasıl Seçilir?",
    titleEn: "How to Choose the Best Hair Transplant Clinic in Gaziantep?",
    titleAr: "كيف تختار أفضل مركز لزراعة الشعر في غازي عنتاب؟",
    metaDescription:
      "Saç ekim merkezi seçerken uzman deneyimi, tek kullanımlık steril uçlar, donör koruması ve doğal ön saç çizgisi kriterleri.",
    metaDescriptionEn:
      "Key medical criteria for selecting a trusted hair restoration clinic and specialist in Gaziantep.",
    metaDescriptionAr:
      "أهم المعايير الطبية لاختيار أفضل مركز وأخصائي زراعة شعر في غازي عنتاب.",
    category: "Sık Sorulan Sorular",
  },
  {
    slug: "fue-mi-yoksa-dhi-sac-ekimi-mi-daha-iyi",
    title: "Safir FUE mi Yoksa DHI Saç Ekimi mi Daha İyi?",
    titleEn: "Sapphire FUE vs. DHI Hair Transplant: Which Is Better?",
    titleAr: "أيهما أفضل: تقنية السفير FUE أم أقلام تشوي DHI؟",
    metaDescription:
      "Geniş açıklıklarda Safir FUE ile mevcut saç aralarını sıklaştırmada DHI Choi Kalem tekniğinin klinik karşılaştırması.",
    metaDescriptionEn:
      "Clinical comparison between real sapphire V-blades and direct Choi Implanter Pens.",
    metaDescriptionAr:
      "مقارنة سريرية بين تقنية السفير FUE وأقلام تشوي المباشرة DHI.",
    category: "Tedavi Yöntemleri",
  },
  {
    slug: "tirassiz-sac-ekimi-mumkun-mu-kimlere-yapilir",
    title: "Tıraşsız Saç Ekimi Mümkün mü, Kimlere Yapılır?",
    titleEn: "Is Unshaven Hair Transplant Possible & Who Is Eligible?",
    titleAr: "هل زراعة الشعر بدون حلاقة ممكنة ولمن تصلح؟",
    metaDescription:
      "Saçları kazıtmadan gizli donör penceresi ve DHI Choi kalemleriyle iş ve sosyal hayata ara vermeden saç sıklaştırma.",
    metaDescriptionEn:
      "Discreet no-shave DHI hair restoration for executives, public servants, and female patients.",
    metaDescriptionAr:
      "زراعة الشعر بدون حلاقة الرأس لرجال الأعمال والموظفين والنساء.",
    category: "Tedavi Yöntemleri",
  },
  {
    slug: "sac-ekiminde-greft-hesaplama-nasil-yapilir",
    title: "Saç Ekiminde Greft Hesaplama Nasıl Yapılır?",
    titleEn: "How Is Graft Count Calculated in Hair Transplantation?",
    titleAr: "كيف يتم حساب عدد البصيلات في زراعة الشعر؟",
    metaDescription:
      "Norwood dökülme evresine, donör bölge kapasitesine ve santimetrekare yoğunluğuna göre bilimsel greft hesaplama.",
    metaDescriptionEn:
      "Scientific graft calculation based on Norwood stage, donor reserve, and target density per cm².",
    metaDescriptionAr:
      "حساب عدد البصيلات علمياً بناءً على درجة الصلع وكثافة المنطقة المانحة.",
    category: "Maliyet ve Planlama",
  },
];

const queryFeaturedPillarArticles = unstable_cache(
  async (): Promise<FeaturedArticleItem[]> => {
    const rows = await prisma.article.findMany({
      where: {
        slug: { in: FEATURED_PILLAR_SLUGS },
      },
      select: {
        slug: true,
        title: true,
        titleEn: true,
        titleAr: true,
        metaDescription: true,
        metaDescriptionEn: true,
        metaDescriptionAr: true,
        category: true,
      },
    });
    if (!rows || rows.length === 0) return FALLBACK_FEATURED_ARTICLES;
    const orderMap = new Map(FEATURED_PILLAR_SLUGS.map((s, idx) => [s, idx]));
    return rows.sort(
      (a, b) => (orderMap.get(a.slug) ?? 99) - (orderMap.get(b.slug) ?? 99)
    );
  },
  ["halilcetin-featured-pillar-articles"],
  { revalidate: 3600, tags: ["articles"] }
);

async function getFeaturedPillarArticles(): Promise<FeaturedArticleItem[]> {
  try {
    return await queryFeaturedPillarArticles();
  } catch {
    return FALLBACK_FEATURED_ARTICLES;
  }
}

const REGIONAL_HUB_CITIES = [
  { tr: "Gaziantep Merkez", en: "Gaziantep Center", ar: "مركز غازي عنتاب", slug: "gaziantep-sac-ekimi", timeTr: "Şehitkamil VIP Klinik", timeEn: "Şehitkamil VIP Clinic", timeAr: "عيادة شهيد كامل" },
  { tr: "Şehitkamil", en: "Şehitkamil", ar: "شهيد كامل", slug: "gaziantep-sehitkamil-sac-ekimi", timeTr: "5-10 dk (Mücahitler)", timeEn: "5-10 min", timeAr: "5-10 دقائق" },
  { tr: "Şahinbey", en: "Şahinbey", ar: "شاهين باي", slug: "gaziantep-sahinbey-sac-ekimi", timeTr: "10-15 dk (Karataş/Binevler)", timeEn: "10-15 min", timeAr: "10-15 دقيقة" },
  { tr: "Nizip", en: "Nizip", ar: "نيزيب", slug: "nizip-sac-ekimi", timeTr: "35 dk (45 km)", timeEn: "35 min (45 km)", timeAr: "35 دقيقة (45 كم)" },
  { tr: "Kilis", en: "Kilis", ar: "كلس", slug: "kilis-sac-ekimi", timeTr: "45 dk (58 km)", timeEn: "45 min (58 km)", timeAr: "45 دقيقة (58 كم)" },
  { tr: "Kahramanmaraş", en: "Kahramanmaraş", ar: "كهرمان مرعش", slug: "kahramanmaras-sac-ekimi", timeTr: "1 saat (82 km)", timeEn: "1 hr (82 km)", timeAr: "ساعة واحدة (82 كم)" },
  { tr: "İslahiye & Nurdağı", en: "İslahiye & Nurdağı", ar: "إصلاحية ونورداغي", slug: "islahiye-sac-ekimi", timeTr: "42-55 dk (O-52)", timeEn: "42-55 min", timeAr: "42-55 دقيقة" },
  { tr: "Osmaniye", en: "Osmaniye", ar: "عثمانية", slug: "osmaniye-sac-ekimi", timeTr: "1 sa 15 dk (125 km)", timeEn: "1h 15m (125 km)", timeAr: "ساعة و15 د (125 كم)" },
  { tr: "Şanlıurfa", en: "Şanlıurfa", ar: "شانلي أورفا", slug: "sanliurfa-sac-ekimi", timeTr: "1 sa 30 dk (150 km)", timeEn: "1h 30m (150 km)", timeAr: "ساعة و30 د (150 كم)" },
  { tr: "Adıyaman", en: "Adıyaman", ar: "أديامان", slug: "adiyaman-sac-ekimi", timeTr: "1 sa 45 dk (152 km)", timeEn: "1h 45m (152 km)", timeAr: "ساعة و45 د (152 كم)" },
  { tr: "Hatay & İskenderun", en: "Hatay & İskenderun", ar: "هاتاي وإسكندرون", slug: "hatay-sac-ekimi", timeTr: "1 sa 50 dk (195 km)", timeEn: "1h 50m (195 km)", timeAr: "ساعة و50 د (195 كم)" },
  { tr: "Adana", en: "Adana", ar: "أضنة", slug: "adana-sac-ekimi", timeTr: "2 sa 10 dk (215 km)", timeEn: "2h 10m (215 km)", timeAr: "ساعتان و10 د (215 كم)" },
  { tr: "Malatya", en: "Malatya", ar: "ملاطية", slug: "malatya-sac-ekimi", timeTr: "2 sa 35 dk (245 km)", timeEn: "2h 35m (245 km)", timeAr: "ساعتان و35 د (245 كم)" },
  { tr: "Mersin", en: "Mersin", ar: "مرسين", slug: "mersin-sac-ekimi", timeTr: "2 sa 50 dk (285 km)", timeEn: "2h 50m (285 km)", timeAr: "ساعتان و50 د (285 كم)" },
  { tr: "Diyarbakır", en: "Diyarbakır", ar: "ديار بكر", slug: "diyarbakir-sac-ekimi", timeTr: "3 sa 10 dk (315 km)", timeEn: "3h 10m (315 km)", timeAr: "3 ساعات و10 د (315 كم)" },
  { tr: "Mardin & Batman", en: "Mardin & Batman", ar: "ماردين وباتمان", slug: "mardin-sac-ekimi", timeTr: "3 sa 20 dk (335 km)", timeEn: "3h 20m (335 km)", timeAr: "3 ساعات و20 د (335 كم)" },
];

export async function HomeView({
  content,
  lang = "tr",
}: {
  content: SiteContent;
  lang?: string;
}) {
  const featuredArticles = await getFeaturedPillarArticles();
  const isEn = lang === "en";
  const isAr = lang === "ar";

  return (
    <>
      <HeroScrollSequence
        hero={content.hero}
        galleryLabels={{
          before: content.ui.gallery.before,
          after: content.ui.gallery.after,
        }}
        whatsapp={content.clinic.whatsapp}
        whatsappAnalysis={content.ui.whatsappAnalysis}
        whatsappLine={content.ui.contact.whatsappLine}
        swipeHint={content.ui.home.swipeHint}
        lang={lang}
      />

      {/* Marquee Strip */}
      <section className="border-y border-line">
        <Marquee pauseOnHover className="[--duration:36s]">
          {content.ui.home.marquee.map((item) => (
            <span
              key={item}
              className="px-8 text-sm tracking-[0.28em] text-muted uppercase"
            >
              {item}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Immediate Crawlable Clinical Authority & Gaziantep Trust Pillars */}
      <section className="border-b border-line bg-card/50 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-background p-6">
              <div className="flex items-center gap-2.5 text-gold text-xs font-semibold uppercase tracking-widest">
                <ShieldCheck size={17} aria-hidden="true" />
                <span>
                  {isEn
                    ? "24+ Years Specialist Authority"
                    : isAr
                    ? "خبرة تخصصية +24 عاماً"
                    : "24+ Yıl Bizzat Uzman Güvencesi"}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl text-foreground">
                {isEn
                  ? "21,876+ Successful Hair & Beard Restorations"
                  : isAr
                  ? "أكثر من 21,876 عملية زراعة شعر ولحية ناجحة"
                  : "Gaziantep'te 21.876+ Başarılı Saç & Sakal Ekimi"}
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted">
                {isEn
                  ? "Every hairline design, donor preservation plan, and micro-channel stage at our Şehitkamil VIP clinic is supervised by Specialist Halil Çetin—never factory-style mass production."
                  : isAr
                  ? "تتم جميع مراحل التخطيط وتصميم خط الجبهة والاقتطاف المتجانس في عيادتنا بشهيد كامل تحت إشراف الأخصائي خليل جتين شخصياً."
                  : "Şehitkamil Mücahitler Mahallesi (Hastaneler Bölgesi) Atay Plaza'daki VIP merkezimizde her operasyon seri üretim mantığıyla değil; Uzman Halil Çetin liderliğinde butik protokolle yürütülür."}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-background p-6">
              <div className="flex items-center gap-2.5 text-gold text-xs font-semibold uppercase tracking-widest">
                <Sparkles size={17} aria-hidden="true" />
                <span>
                  {isEn
                    ? "Needle-Free & Painless Comfort"
                    : isAr
                    ? "تخدير مريح بدون ألم"
                    : "İğnesiz & Konforlu Anestezi"}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl text-foreground">
                {isEn
                  ? "Single-Use Sapphire, DHI Choi & 24K Gold Tips"
                  : isAr
                  ? "شفرات السفير وأقلام تشوي DHI وتقنية الذهب"
                  : "Safir FUE, DHI Choi Kalem & Gold Teknolojisi"}
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted">
                {isEn
                  ? "Needle-free pressure local anesthesia eliminates injection anxiety, while single-patient sterile sapphire blades and Choi pens deliver 98%+ follicle survival."
                  : isAr
                  ? "تخدير موضعي مريح بدون إبر وأدوات معقمة تستخدم لمريض واحد فقط لضمان نسبة ثبات تتجاوز 98%."
                  : "İğne korkusu olan danışanlarımız için basınçlı iğnesiz konforlu lokal anestezi uygulanır; tek kullanımlık gerçek safir kristal, DHI Choi ve altın uçlarla %98+ kök tutunma başarısı sağlanır."}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-background p-6">
              <div className="flex items-center gap-2.5 text-gold text-xs font-semibold uppercase tracking-widest">
                <MapPin size={17} aria-hidden="true" />
                <span>
                  {isEn
                    ? "Regional Hub · Same-Day Access"
                    : isAr
                    ? "المركز الإقليمي · وصول يومي"
                    : "Gaziantep & 14 Çevre İlin Merkezi"}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl text-foreground">
                {isEn
                  ? "45–120 Min From Neighboring Cities via O-52"
                  : isAr
                  ? "45–120 دقيقة من المدن المجاورة عبر الطريق السريع"
                  : "Şehitkamil, Şahinbey ve Çevre İllerden Kolay Ulaşım"}
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted">
                {isEn
                  ? "Direct 8-min access from O-52 Highway and 20-min from GZT Airport for Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Osmaniye, Hatay, Adana, and Diyarbakır guests."
                  : isAr
                  ? "موقع مركزي على بعد 8 دقائق من الطريق السريع و20 دقيقة من مطار غازي عنتاب لمراجعي كهرمان مرعش وشانلي أورفا وكلس وهاتاي وأضنة."
                  : "Şahinbey, İbrahimli ve Karataş'tan 10 dakikada; Kilis, Kahramanmaraş, Nizip, Osmaniye, Şanlıurfa, Adıyaman, Hatay ve Adana'dan O-52 otoyoluyla günübirlik gelip aynı akşam dönebilirsiniz."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="relative min-h-[40vh] overflow-hidden border-b border-line bg-background/50 py-24">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 opacity-50 blur-[120px]" />

          <div className="relative z-10 mx-auto grid max-w-5xl gap-8 px-5 md:grid-cols-2 md:items-center">
            {/* Left Column - Photo */}
            <div className="flex flex-col items-center md:items-end md:pr-8">
              <div className="relative mb-6 rounded-2xl border border-line bg-background p-2 aspect-[3/4] w-[90%] max-w-[400px] sm:max-w-[450px] md:max-w-[500px]">
                <div className="relative w-full h-full overflow-hidden rounded-xl">
                  <Image
                    src="/halil-cetin-yeni-upd.jpeg"
                    alt="Gaziantep Saç Ekim Uzmanı Halil Çetin — Safir FUE, DHI ve Gold Saç Ekimi"
                    fill
                    sizes="(max-width: 768px) 90vw, 450px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Bio & Stats */}
            <div className="flex flex-col items-center border-t border-line pt-16 text-center md:items-start md:border-l md:border-t-0 md:pl-12 md:pt-0 md:text-left">
              <h2 className="font-display text-3xl text-foreground md:text-5xl">
                Halil Çetin
              </h2>
              <p className="mt-2 mb-10 text-xs tracking-[0.28em] text-gold uppercase">
                {content.ui.bio.founderTitle}
              </p>

              <p className="mb-3 text-xs tracking-[0.28em] text-gold uppercase">
                {content.ui.bio.expertiseAndTrust}
              </p>
              <div className="flex items-end text-gold">
                <NumberTicker
                  value={21876}
                  className="font-display text-[72px] sm:text-[80px] font-light leading-none tracking-tighter"
                />
                <span className="mb-3 ml-2 font-display text-6xl sm:text-7xl font-light">+</span>
              </div>
              <h3 className="mt-5 font-display text-3xl text-foreground md:text-4xl">
                {content.ui.bio.experience}
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                {content.ui.bio.description}
              </p>

              <ul className="mt-5 space-y-2 text-xs text-foreground/85 text-left">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-gold shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Golden Ratio Laser Front Hairline Design"
                      : isAr
                      ? "تصميم خط الجبهة بالليزر وفق النسبة الذهبية"
                      : "Altın Oran Lazer Ön Saç Çizgisi Tasarımı"}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-gold shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? "Homogeneous Donor Protection & 12-Month Follow-up"
                      : isAr
                      ? "حماية المنطقة المانحة ومتابعة لمدة 12 شهراً"
                      : "İzsiz Homojen Donör Alımı & 12 Ay Birebir Kontrol"}
                  </span>
                </li>
              </ul>

              <Link
                href={localizedPath(lang, "/halil-cetin-kimdir")}
                className="mt-8 group inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-6 py-3 text-sm font-medium text-gold transition-all hover:bg-gold hover:text-black"
              >
                <span className="truncate">{content.ui.bio.button}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 transition-transform group-hover:rotate-12" />
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ReelsGallery
        title={content.ui.home.reelsTitle}
        subtitle={content.ui.home.reelsSubtitle}
      />

      <ScrollReveal>
        <section className="cv-auto mx-auto max-w-6xl px-5 py-24">
          <div className="flex items-end justify-between gap-8">
            <div>
              <p className="text-xs tracking-[0.28em] text-gold uppercase">
                {content.ui.home.treatmentsEyebrow}
              </p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                {content.ui.home.treatmentsTitle}
              </h2>
            </div>
            <Link
              href={localizedPath(lang, "/tedaviler")}
              className="hidden items-center gap-2 text-sm text-gold md:flex"
            >
              {content.ui.home.allTreatments} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {content.treatments.map((treatment, i) => (
              <Link
                key={treatment.id}
                href={localizedPath(lang, `/tedaviler/${treatment.slug}`)}
              >
                <PinCard title={String(i + 1).padStart(2, "0")}>
                  <div className="flex min-h-[360px] flex-col justify-between p-7 group">
                    <div>
                      <h3 className="font-display text-3xl">{treatment.title}</h3>
                      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                        {treatment.excerpt}
                      </p>
                    </div>

                    <div className="my-6 overflow-hidden rounded-xl border border-line relative h-48 w-full">
                      <Image
                        src={treatment.image || "/protocols/dogal-sac-cizgisi-tasarimi-fue.jpg"}
                        alt={treatment.imageAlt || treatment.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs tracking-wide text-gold">
                      <span>{treatment.grafts}</span>
                      <span>{treatment.duration}</span>
                    </div>
                  </div>
                </PinCard>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Semantic Technique Comparison Table & Graft Calculator Hub */}
      <ScrollReveal>
        <section className="cv-auto border-t border-line bg-card/40 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.28em] text-gold uppercase">
                  {isEn
                    ? "Clinical Protocol Matrix · Gaziantep"
                    : isAr
                    ? "مقارنة تقنيات زراعة الشعر · غازي عنتاب"
                    : "Klinik Teknik Karşılaştırması · Gaziantep"}
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-5xl text-foreground">
                  {isEn
                    ? "Sapphire FUE vs. DHI Choi Pen vs. Gold FUE"
                    : isAr
                    ? "مقارنة تقنية سفير FUE وأقلام تشوي DHI وتقنية الذهب"
                    : "Gaziantep Saç Ekimi Teknikleri Karşılaştırması"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {isEn
                    ? "Every scalp anatomy and hair loss pattern requires a tailored micro-surgical instrument. Compare graft capacity, density per cm², shaving requirement, and recovery time at our Şehitkamil VIP clinic."
                    : isAr
                    ? "تتطلب كل حالة تساقط شعر أداة جراحية دقيقة مخصصة. قارن بين سعة البصيلات والكثافة ومدة التعافي في عيادتنا في شهيد كامل بغازي عنتاب."
                    : "Her dökülme tipi (Norwood 2–7), saç teli kalınlığı ve donör kapasitesi farklı mikro-cerrahi uç gerektirir. Şehitkamil Gaziantep VIP kliniğimizde uygulanan tekniklerin greft kapasitesi, santimetrekare yoğunluğu ve iyileşme sürelerini karşılaştırın."}
                </p>
              </div>
              <Link
                href={localizedPath(lang, "/sac-ekimi-fiyatlari")}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-transform hover:scale-105 dark:text-black"
              >
                <Calculator size={16} aria-hidden="true" />
                {isEn
                  ? "2026–2027 Pricing & Graft Calculator"
                  : isAr
                  ? "أسعار 2026–2027 وحاسبة البصيلات"
                  : "2026 – 2027 Fiyatlar & Greft Hesapla"}
              </Link>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-background">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-card text-xs tracking-wider text-gold uppercase">
                    <th scope="col" className="px-6 py-4 font-semibold">
                      {isEn ? "Technique" : isAr ? "التقنية" : "Saç Ekimi Tekniği"}
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold">
                      {isEn ? "Micro Instrument" : isAr ? "الأداة الدقيقة" : "Kullanılan Mikro Uç"}
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold">
                      {isEn ? "Max Grafts / Session" : isAr ? "أقصى عدد بصيلات" : "Seans Greft Kapasitesi"}
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold">
                      {isEn ? "Shaving" : isAr ? "الحلاقة" : "Tıraş Gereksinimi"}
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold">
                      {isEn ? "Crust Healing" : isAr ? "التعافي" : "Kabuk Dökümü / İyileşme"}
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold">
                      {isEn ? "Ideal Candidate" : isAr ? "الحالة المثالية" : "En Uygun Aday"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  <tr className="hover:bg-card/60 transition-colors">
                    <th scope="row" className="px-6 py-4 font-medium text-foreground">
                      <Link href={localizedPath(lang, "/tedaviler/safir-fue")} className="text-gold hover:underline">
                        {isEn ? "Sapphire FUE" : isAr ? "سفير FUE" : "Safir FUE Saç Ekimi"}
                      </Link>
                    </th>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Real Sapphire Crystal Blade (1.0–1.3 mm)" : isAr ? "شفرة حجر السفير الحقيقي" : "Gerçek Safir Kristal Bıçak (1.0–1.3 mm V-Kanal)"}
                    </td>
                    <td className="px-6 py-4 text-foreground font-medium">3.000 – 5.500 Greft</td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Full or Partial" : isAr ? "كاملة أو جزئية" : "Tam veya Kısmi Tıraş"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "8–10 Days" : isAr ? "8–10 أيام" : "8–10 Gün"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Wide recession (Norwood 3–6), max coverage" : isAr ? "الصلع الواسع وتغطية شاملة" : "Geniş açıklık (Norwood 3–6), maksimum kapama"}
                    </td>
                  </tr>
                  <tr className="hover:bg-card/60 transition-colors">
                    <th scope="row" className="px-6 py-4 font-medium text-foreground">
                      <Link href={localizedPath(lang, "/tedaviler/dhi-sac-ekimi")} className="text-gold hover:underline">
                        {isEn ? "DHI (Choi Implanter)" : isAr ? "تقنية DHI أقلام تشوي" : "DHI Saç Ekimi (Choi Kalem)"}
                      </Link>
                    </th>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Hollow Choi Implanter Pen (0.6–0.9 mm)" : isAr ? "قلم تشوي الدقيق" : "Choi İmplanter Kalem (0.6–0.9 mm Kanalsız)"}
                    </td>
                    <td className="px-6 py-4 text-foreground font-medium">1.800 – 3.800 Greft</td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Unshaven Possible" : isAr ? "بدون حلاقة متاح" : "Tıraşsız Uygulamaya Uygun"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "7–9 Days" : isAr ? "7–9 أيام" : "7–9 Gün"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Densification between existing hair, frontal line" : isAr ? "تكثيف الشعر الحالي وخط الجبهة" : "Mevcut saç aralarını sıklaştırma, ön hat ve tepe"}
                    </td>
                  </tr>
                  <tr className="hover:bg-card/60 transition-colors">
                    <th scope="row" className="px-6 py-4 font-medium text-foreground">
                      <Link href={localizedPath(lang, "/tedaviler/gold-sac-ekimi")} className="text-gold hover:underline">
                        {isEn ? "Gold FUE Protocol" : isAr ? "تقنية الذهب Gold FUE" : "Gold Saç Ekimi"}
                      </Link>
                    </th>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "24K Biocompatible Gold Micro-Tips" : isAr ? "رؤوس مطلية بالذهب الحيوي" : "Biyouyumlu Altın Alaşım Mikro Uçlar"}
                    </td>
                    <td className="px-6 py-4 text-foreground font-medium">2.500 – 5.000 Greft</td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Full or Partial" : isAr ? "كاملة أو جزئية" : "Tam veya Kısmi Tıraş"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "6–8 Days (Minimal Edema)" : isAr ? "6–8 أيام (أقل تورم)" : "6–8 Gün (Minimum Ödem)"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Sensitive skin, metal allergy, ultra-fast recovery" : isAr ? "البشرة الحساسة والتعافي السريع" : "Hassas cilt yapısı, metal alerjisi, hızlı sosyal dönüş"}
                    </td>
                  </tr>
                  <tr className="hover:bg-card/60 transition-colors">
                    <th scope="row" className="px-6 py-4 font-medium text-foreground">
                      <Link href={localizedPath(lang, "/tedaviler/tirassiz-sac-ekimi")} className="text-gold hover:underline">
                        {isEn ? "Unshaven Hair Transplant" : isAr ? "زراعة الشعر بدون حلاقة" : "Tıraşsız Saç Ekimi"}
                      </Link>
                    </th>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Window Donor Extraction + DHI Choi" : isAr ? "اقتطاف نافذة مخفية + DHI" : "Gizli Pencere Donör Alımı + DHI Choi"}
                    </td>
                    <td className="px-6 py-4 text-foreground font-medium">1.500 – 3.000 Greft</td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "No Visible Shave" : isAr ? "بدون حلاقة ظاهرة" : "Görünür Tıraş Yok"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "5–7 Days (Camouflaged)" : isAr ? "5–7 أيام" : "5–7 Gün (Saçla Kamufle)"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Executives, public figures, women" : isAr ? "رجال الأعمال والنساء" : "İş insanları, kamu çalışanları ve kadın hastalar"}
                    </td>
                  </tr>
                  <tr className="hover:bg-card/60 transition-colors">
                    <th scope="row" className="px-6 py-4 font-medium text-foreground">
                      <Link href={localizedPath(lang, "/tedaviler/sakal-ekimi")} className="text-gold hover:underline">
                        {isEn ? "Beard, Mustache & Eyebrow" : isAr ? "زراعة اللحية والشارب والحواجب" : "Sakal, Bıyık & Kaş Ekimi"}
                      </Link>
                    </th>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Single-Follicle 0.6 mm Choi / Sapphire" : isAr ? "قلم تشوي للبصيلات الأحادية" : "Tekli Kök Odaklı 0.6 mm Mikro İmplanter"}
                    </td>
                    <td className="px-6 py-4 text-foreground font-medium">400 – 3.000 Greft</td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Hidden Nape Window" : isAr ? "منطقة خلفية مخفية" : "Ense Gizli Pencere"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "6–8 Days" : isAr ? "6–8 أيام" : "6–8 Gün"}
                    </td>
                    <td className="px-6 py-4 text-muted">
                      {isEn ? "Patchy beard, facial scars, eyebrow shaping" : isAr ? "فراغات اللحية والحواجب" : "Köse sakal boşlukları, yara izi kapatma, doğal kaş açısı"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ResultsGallery
        eyebrow={content.ui.gallery.eyebrow}
        title={content.ui.gallery.title}
        monthsLater={content.ui.gallery.monthsLater}
      />

      <GoldSection content={content} lang={lang} />

      <ScrollReveal>
        <section className="cv-auto border-y border-line bg-card/40">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 pt-12 pb-16 md:grid-cols-4">
            {content.stats.map((stat) => (
              <div key={stat.id}>
                <p className="font-display text-5xl text-gold-soft">
                  <NumberTicker value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ProcessRail
        steps={content.process}
        eyebrow={content.ui.home.processEyebrow}
        title={content.ui.home.processTitle}
      />

      {/* Regional Authority Hub: Gaziantep & Surrounding Provinces */}
      <ScrollReveal>
        <section className="cv-auto border-t border-line bg-card/30 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs tracking-[0.28em] text-gold uppercase">
                  {isEn
                    ? "Southeastern & Mediterranean Regional Reference Center"
                    : isAr
                    ? "المركز المرجعي الإقليمي في غازي عنتاب والمدن المجاورة"
                    : "Güneydoğu ve Doğu Akdeniz Bölgesel Referans Merkezi"}
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-5xl text-foreground">
                  {isEn
                    ? "Gaziantep & Neighboring Cities Hair Transplant Hub"
                    : isAr
                    ? "زراعة الشعر في غازي عنتاب والولايات المجاورة"
                    : "Gaziantep ve Çevre İller İçin VIP Saç Ekimi Merkezi"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {isEn
                    ? "Located in Şehitkamil Medical Plaza District right off the O-52 TAG Highway and 20 minutes from Gaziantep Airport (GZT), our clinic serves patients daily from Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Osmaniye, Hatay, Adana, Malatya, Diyarbakır, and Mardin."
                    : isAr
                    ? "تقع عيادتنا في حي المراكز الطبية في شهيد كامل بغازي عنتاب على بعد 20 دقيقة من المطار، ونستقبل يومياً المراجعين من كهرمان مرعش وشانلي أورفا وكلس وأديامان وهاتاي وأضنة وديار بكر وماردين."
                    : "Şehitkamil Mücahitler Mahallesi (Hastaneler Bölgesi) Atay Plaza'da, O-52 Otoyolu çıkışına 8 dakika ve Gaziantep Havalimanı'na 20 dakika mesafede yer alan VIP kliniğimiz; İstanbul'a uçak yolculuğu yapmadan kendi bölgesinde 24 yıllık uzman güvencesiyle saç ekimi yaptırmak isteyen çevre il hastalarımıza günübirlik veya VIP konaklamalı protokol sunar."}
                </p>
              </div>
              <Link
                href={localizedPath(lang, "/hizmet-bolgeleri")}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3.5 text-xs font-semibold tracking-wider text-gold uppercase transition-colors hover:bg-gold hover:text-black"
              >
                <MapPin size={16} aria-hidden="true" />
                {isEn
                  ? "Regional Travel & Hotel Matrix"
                  : isAr
                  ? "دليل الوصول والإقامة للمدن"
                  : "Tüm Çevre İller Ulaşım Rehberi"}
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-line bg-background p-6">
                <Car size={22} aria-hidden="true" className="text-gold" />
                <h3 className="mt-4 font-display text-2xl text-foreground">
                  {isEn ? "Same-Day Return Protocol" : isAr ? "العودة في نفس اليوم" : "Günübirlik İşlem & Dönüş"}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {isEn
                    ? "Patients within 1–2 hours (Kilis, Kahramanmaraş, Nizip, Osmaniye, Şanlıurfa, Adıyaman, Hatay) arrive at 08:30 and comfortably return home the same evening."
                    : isAr
                    ? "يمكن للمراجعين من المدن القريبة الحضور صباحاً والعودة في مساء نفس اليوم بعد انتهاء العملية."
                    : "Kilis, Kahramanmaraş, Nizip, İslahiye, Osmaniye, Şanlıurfa, Adıyaman ve Hatay'dan gelen misafirlerimiz sabah 08:30'da işleme başlayıp akşam evlerine dönebilmektedir."}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-background p-6">
                <Hotel size={22} aria-hidden="true" className="text-gold" />
                <h3 className="mt-4 font-display text-2xl text-foreground">
                  {isEn ? "VIP Hotel & Airport Transfer" : isAr ? "إقامة فندقية واستقبال VIP" : "VIP Konaklama & Transfer"}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {isEn
                    ? "For guests traveling 2.5+ hours (Adana, Mersin, Malatya, Diyarbakır, Mardin, Batman, Europe & Gulf), we coordinate 5-star hotel stay and first clinical wash."
                    : isAr
                    ? "للضيوف القادمين من المدن البعيدة أو خارج تركيا نوفر تنسيق الإقامة الفندقية والغسيل الطبي الأول."
                    : "Adana, Mersin, Malatya, Diyarbakır, Mardin, Batman, Elazığ ve yurt dışından gelen hastalarımız için anlaşmalı otel konaklaması, VIP transfer ve ertesi gün ilk yıkama planlanır."}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-background p-6">
                <ShieldCheck size={22} aria-hidden="true" className="text-gold" />
                <h3 className="mt-4 font-display text-2xl text-foreground">
                  {isEn ? "12-Month Remote & Clinic Follow-up" : isAr ? "متابعة طبية لمدة 12 شهراً" : "12 Ay Kesintisiz Uzman Takibi"}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {isEn
                    ? "WhatsApp photo check-ins on days 3, 10, 30 and months 3, 6, 12 directly reviewed by Specialist Halil Çetin, plus in-clinic PRP/mesotherapy visits."
                    : isAr
                    ? "متابعة دورية عبر واتساب وفي العيادة بإشراف مباشر من الأخصائي خليل جتين لمدة عام كامل."
                    : "3. gün, 10. gün kabuk dökümü, 1., 3., 6. ve 12. ay kontrolleriniz hem WhatsApp üzerinden bizzat Uzman Halil Çetin tarafından hem de kliniğimizde takip edilir."}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {REGIONAL_HUB_CITIES.map((city) => (
                <Link
                  key={city.slug}
                  href={localizedPath(lang, `/bilgi-bankasi/${city.slug}`)}
                  className="group flex items-center justify-between rounded-xl border border-line bg-background px-4 py-3.5 transition-all hover:border-gold/60 hover:bg-card"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground group-hover:text-gold transition-colors">
                      {isEn ? city.en : isAr ? city.ar : city.tr}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">
                      {isEn ? city.timeEn : isAr ? city.timeAr : city.timeTr}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="ml-2 shrink-0 text-muted group-hover:text-gold transition-colors"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Featured Medical Guides from Knowledge Base */}
      {featuredArticles.length > 0 && (
        <ScrollReveal>
          <section className="cv-auto mx-auto max-w-6xl px-5 py-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.28em] text-gold uppercase">
                  {content.ui.knowledgeBase.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-5xl text-foreground">
                  {isEn
                    ? "Essential Hair Transplant Guides"
                    : isAr
                    ? "أهم أدلة ومقالات زراعة الشعر"
                    : "Gaziantep Saç Ekimi Rehberi & Uzman Makaleleri"}
                </h2>
              </div>
              <Link
                href={localizedPath(lang, "/bilgi-bankasi")}
                className="inline-flex items-center gap-2 text-sm text-gold hover:underline"
              >
                <BookOpen size={16} aria-hidden="true" />
                {isEn
                  ? "Explore All Guides"
                  : isAr
                  ? "تصفح جميع المقالات"
                  : "Tüm Bilgi Bankası Rehberleri"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {featuredArticles.map((art) => {
                const title =
                  (isEn ? art.titleEn : isAr ? art.titleAr : art.title) || art.title;
                const excerpt =
                  (isEn
                    ? art.metaDescriptionEn
                    : isAr
                    ? art.metaDescriptionAr
                    : art.metaDescription) ||
                  art.metaDescription ||
                  "";
                return (
                  <Link
                    key={art.slug}
                    href={localizedPath(lang, `/bilgi-bankasi/${art.slug}`)}
                    className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-all hover:border-gold/50 hover:bg-card-hover"
                  >
                    <div>
                      <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] tracking-widest text-gold uppercase">
                        {content.ui.knowledgeBase.categories[art.category] || art.category}
                      </span>
                      <h3 className="mt-4 font-display text-2xl leading-snug text-foreground group-hover:text-gold transition-colors">
                        {title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted">
                        {excerpt}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-gold">
                      {content.ui.knowledgeBase.readAll}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </ScrollReveal>
      )}

      <ScrollReveal>
        <section className="cv-auto overflow-hidden border-y border-line py-16">
          <p className="mb-8 text-center text-xs tracking-[0.28em] text-gold uppercase">
            {content.ui.home.testimonialsEyebrow}
          </p>
          <Marquee pauseOnHover className="[--duration:50s]">
            {content.testimonials.map((item) => (
              <figure
                key={item.id}
                className="w-[340px] rounded-2xl border border-line bg-card p-5"
              >
                <blockquote className="text-sm leading-7 text-foreground/90">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-4 text-xs tracking-wide text-muted">
                  {item.name} · {item.country}
                </figcaption>
              </figure>
            ))}
          </Marquee>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section
          aria-labelledby="home-faq-heading"
          className="cv-auto mx-auto max-w-6xl px-5 py-24"
        >
          <h2 id="home-faq-heading" className="font-display text-4xl">
            {content.ui.home.faqTitle}
          </h2>
          <div className="mt-10">
            <FaqList items={content.faqs} />
          </div>
        </section>
      </ScrollReveal>

      <CtaSection content={content} lang={lang} />
    </>
  );
}

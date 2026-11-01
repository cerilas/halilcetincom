"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { localizedPath, whatsappHref } from "@/lib/utils";

type StageOption = {
  id: string;
  badge: string;
  title: string;
  desc: string;
  grafts: string;
  method: string;
  duration: string;
  sessions: string;
};

const STAGES_TR: StageOption[] = [
  {
    id: "n2",
    badge: "Evre 2",
    title: "Şakak & Ön Saç Çizgisi Açılması",
    desc: "Alın köşelerinde hafif gerileme ve ön saç çizgisi tasarım ihtiyacı.",
    grafts: "1.500 – 2.200 Greft",
    method: "DHI (Choi Pen) veya Tıraşsız DHI",
    duration: "5 – 6 Saat",
    sessions: "Tek Seans",
  },
  {
    id: "n3",
    badge: "Evre 3",
    title: "Belirgin Ön Hat & Şakak Seyrelmesi",
    desc: "M şeklinde belirgin şakak açılması ve ön bölgede yoğunluk kaybı.",
    grafts: "2.500 – 3.200 Greft",
    method: "Safir FUE veya Gold Saç Ekimi",
    duration: "6 – 7 Saat",
    sessions: "Tek Seans",
  },
  {
    id: "n4",
    badge: "Evre 4",
    title: "Ön Bölge + Tepe (Vertex) Açıklığı",
    desc: "Hem ön saç çizgisinde gerileme hem de tepe bölgesinde seyrelme.",
    grafts: "3.300 – 4.200 Greft",
    method: "Safir FUE + DHI Kombine Protokol",
    duration: "6 – 8 Saat",
    sessions: "Tek Seans",
  },
  {
    id: "n5",
    badge: "Evre 5",
    title: "Geniş Ön ve Tepe Bölgesi Kaybı",
    desc: "Ön ve tepe bölgesindeki açıklığın birleşmeye yaklaştığı ileri dökülme.",
    grafts: "4.200 – 5.000 Greft",
    method: "Maksimum Greft Safir FUE / Gold FUE",
    duration: "7 – 8 Saat",
    sessions: "1 Ana Seans (Donör Kapasitesine Göre)",
  },
  {
    id: "n6",
    badge: "Evre 6–7",
    title: "İleri Derece Tam Açıklık",
    desc: "Ön, orta ve tepe bölgesinin tamamen açıldığı geniş restorasyon alanı.",
    grafts: "5.000 – 6.500+ Greft",
    method: "Safir FUE + Sakal/Göğüs Destekli Planlama",
    duration: "7 – 9 Saat",
    sessions: "1 veya 2 Seans (12 Ay Arayla)",
  },
  {
    id: "female",
    badge: "Tıraşsız / Kadın",
    title: "Kadın Tipi Seyrelme & Sıklaştırma",
    desc: "Mevcut saçları kesmeden aralara yüksek yoğunluklu sıklaştırma ekimi.",
    grafts: "1.800 – 3.000 Greft",
    method: "Tıraşsız DHI (Choi Kalem Tekniği)",
    duration: "6 – 7 Saat",
    sessions: "Tek Seans",
  },
  {
    id: "beard",
    badge: "Sakal & Kaş",
    title: "Sakal, Bıyık veya Kaş Restorasyonu",
    desc: "Köselik, bölgesel boşluk, yara izi kapatma veya altın oran kaş tasarımı.",
    grafts: "400 – 2.500 Greft",
    method: "Mikro DHI Hassas Açı Tekniği",
    duration: "3 – 6 Saat",
    sessions: "Tek Seans",
  },
];

const STAGES_EN: StageOption[] = [
  {
    id: "n2",
    badge: "Stage 2",
    title: "Temple & Front Hairline Recession",
    desc: "Mild temple recession requiring natural golden-ratio hairline restoration.",
    grafts: "1,500 – 2,200 Grafts",
    method: "DHI (Choi Pen) or Unshaven DHI",
    duration: "5 – 6 Hours",
    sessions: "Single Session",
  },
  {
    id: "n3",
    badge: "Stage 3",
    title: "Distinct M-Shaped Frontal Thinning",
    desc: "Noticeable recession at temples and loss of frontal hair density.",
    grafts: "2,500 – 3,200 Grafts",
    method: "Sapphire FUE or Gold FUE",
    duration: "6 – 7 Hours",
    sessions: "Single Session",
  },
  {
    id: "n4",
    badge: "Stage 4",
    title: "Frontal Zone + Crown (Vertex) Loss",
    desc: "Recession in the front hairline combined with thinning in the crown.",
    grafts: "3,300 – 4,200 Grafts",
    method: "Sapphire FUE + DHI Combined Protocol",
    duration: "6 – 8 Hours",
    sessions: "Single Session",
  },
  {
    id: "n5",
    badge: "Stage 5",
    title: "Extensive Frontal & Mid-Scalp Loss",
    desc: "Advanced hair loss where frontal and vertex zones nearly merge.",
    grafts: "4,200 – 5,000 Grafts",
    method: "Maximum Graft Sapphire FUE / Gold FUE",
    duration: "7 – 8 Hours",
    sessions: "1 Main Session",
  },
  {
    id: "n6",
    badge: "Stage 6–7",
    title: "Full Frontal-to-Crown Restoration",
    desc: "Complete hair loss across front, mid-scalp, and crown zones.",
    grafts: "5,000 – 6,500+ Grafts",
    method: "Sapphire FUE + Beard Donor Support",
    duration: "7 – 9 Hours",
    sessions: "1 or 2 Sessions",
  },
  {
    id: "female",
    badge: "Unshaven / Women",
    title: "Female Hairline & Diffuse Densification",
    desc: "High-density implantation between existing hair without shaving.",
    grafts: "1,800 – 3,000 Grafts",
    method: "Unshaven DHI (Choi Implanter)",
    duration: "6 – 7 Hours",
    sessions: "Single Session",
  },
];

const STAGES_AR: StageOption[] = [
  {
    id: "n2",
    badge: "المرحلة 2",
    title: "تراجع خط الجبهة والصدغين",
    desc: "تراجع خفيف في زوايا الجبهة وتصميم خط الشعر الأمامي.",
    grafts: "1,500 – 2,200 بصيلة",
    method: "تقنية DHI أو الزراعة بدون حلاقة",
    duration: "5 – 6 ساعات",
    sessions: "جلسة واحدة",
  },
  {
    id: "n3",
    badge: "المرحلة 3",
    title: "فراغات واضحة في المقدمة",
    desc: "تراجع واضح على شكل حرف M وفقدان الكثافة الأمامية.",
    grafts: "2,500 – 3,200 بصيلة",
    method: "السفير FUE أو التقنية الذهبية",
    duration: "6 – 7 ساعات",
    sessions: "جلسة واحدة",
  },
  {
    id: "n4",
    badge: "المرحلة 4",
    title: "المقدمة + منطقة التاج",
    desc: "فقدان الشعر في الخط الأمامي مع ترقق في قمة الرأس.",
    grafts: "3,300 – 4,200 بصيلة",
    method: "بروتوكول مدمج سفير FUE + DHI",
    duration: "6 – 8 ساعات",
    sessions: "جلسة واحدة",
  },
  {
    id: "n5",
    badge: "المرحلة 5–6",
    title: "صلع متقدم ومساحة واسعة",
    desc: "فقدان واسع يغطي المقدمة والوسط ومنطقة التاج.",
    grafts: "4,500 – 6,000+ بصيلة",
    method: "أقصى عدد بصيلات بتقنية السفير FUE",
    duration: "7 – 9 ساعات",
    sessions: "جلسة رئيسية أو جلستين",
  },
];

export function GraftCalculator({
  whatsapp,
  lang = "tr",
}: {
  whatsapp: string;
  lang?: string;
}) {
  const stages = lang === "en" ? STAGES_EN : lang === "ar" ? STAGES_AR : STAGES_TR;
  const [selectedId, setSelectedId] = useState<string>(stages[2]?.id || stages[0].id);
  const [fromOutOfTown, setFromOutOfTown] = useState<boolean>(false);

  const active = stages.find((s) => s.id === selectedId) || stages[0];

  const ui =
    lang === "en"
      ? {
          eyebrow: "Interactive Graft & Protocol Estimator",
          title: "Calculate Your Estimated Graft Count",
          subtitle:
            "Select the hair loss pattern closest to yours to see the recommended graft range, surgical technique, and personalized Gaziantep VIP package.",
          outOfTownLabel: "I am traveling from outside Gaziantep (VIP Hotel + Airport/Bus Transfer Package)",
          estimatedGrafts: "Estimated Graft Range",
          recommendedMethod: "Recommended Technique",
          opDuration: "Operation Duration",
          sessionPlan: "Session Plan",
          includedTitle: "Included in All Halil Çetin VIP Protocols",
          included: [
            "Pre-op Trichological Hair & Donor Analysis + Blood Tests",
            "Golden-Ratio Laser Hairline Design by Specialist Halil Çetin",
            "Post-Op Medical Care Kit, First Clinical Wash & 12-Month Follow-Up",
            ...(fromOutOfTown
              ? ["VIP Hotel Accommodation & Gaziantep Airport / Terminal Transfer"]
              : ["Same-Day Discharge & Direct Specialist WhatsApp Support"]),
          ],
          waCta: "Get Exact 2026 Price Quote on WhatsApp",
          bookCta: "Book Free Clinical Analysis",
          waMsg: `Hello, I used the graft calculator (${active.badge}: ${active.title} — ${active.grafts}${fromOutOfTown ? ", VIP Out-of-Town Package" : ""}). Could I get a personalized analysis and 2026 price quote?`,
        }
      : lang === "ar"
      ? {
          eyebrow: "حاسبة البصيلات والبروتوكول التفاعلية",
          title: "احسب عدد البصيلات التقريبي لحالتك",
          subtitle:
            "اختر درجة تساقط الشعر الأقرب لحالتك لمعرفة عدد البصيلات المقترح والتقنية الأنسب في عيادتنا بغازي عنتاب.",
          outOfTownLabel: "سأحضر من خارج غازي عنتاب (باقة إقامة فندقية VIP + استقبال وتوصيل)",
          estimatedGrafts: "عدد البصيلات المتوقع",
          recommendedMethod: "التقنية الموصى بها",
          opDuration: "مدة العملية",
          sessionPlan: "خطة الجلسات",
          includedTitle: "مشمول في جميع باقات خليل جتين VIP",
          included: [
            "تحليل شامل للشعر والمنطقة المانحة وفحوصات الدم",
            "تصميم خط الجبهة بالنسبة الذهبية بإشراف الأخصائي خليل جتين",
            "حقيبة العناية الطبية والغسيل الأول ومتابعة لمدة 12 شهراً",
          ],
          waCta: "احصل على عرض السعر عبر واتساب",
          bookCta: "احجز موعد استشارة مجانية",
          waMsg: `مرحباً، قمت بحساب البصيلات (${active.badge}: ${active.title} — ${active.grafts}). أرغب في الحصول على تحليل مجاني وعرض سعر.`,
        }
      : {
          eyebrow: "İnteraktif Greft & Teknik Hesaplama Aracı",
          title: "Dökülme Evrenize Göre Greft İhtiyacınızı Hesaplayın",
          subtitle:
            "Saç veya sakal yapınıza en yakın evreyi seçin; tahmini greft aralığınızı, önerilen tekniği ve Gaziantep VIP klinik protokolünüzü anında görün.",
          outOfTownLabel:
            "Gaziantep dışından (Kahramanmaraş, Şanlıurfa, Kilis, Adıyaman, Hatay, Adana, Diyarbakır vb. veya Yurt Dışı) geliyorum — VIP Konaklama & Transfer",
          estimatedGrafts: "Tahmini Greft İhtiyacı",
          recommendedMethod: "Önerilen Ekim Tekniği",
          opDuration: "Operasyon Süresi",
          sessionPlan: "Seans Planlaması",
          includedTitle: "Halil Çetin VIP Protokolüne Dahil Hizmetler",
          included: [
            "Detaylı Trikolojik Donör Analizi & Operasyon Öncesi Kan Tahlilleri",
            "Uzman Halil Çetin ile Lazer Destekli Altın Oran Ön Saç Çizgisi Tasarımı",
            "Medikal Bakım Seti, Klinikte İlk Yıkama ve 12 Ay Birebir Takip",
            ...(fromOutOfTown
              ? [
                  "Şehir Dışı / Yurt Dışı Hastalarımıza Özel VIP Otel Konaklaması & Havalimanı/Otogar Transferi",
                ]
              : [
                  "Aynı Gün Konforlu Taburcu & Şehitkamil Atay Plaza'da Birebir Kontrol",
                ]),
          ],
          waCta: "Bu Plan İçin WhatsApp'tan Net Fiyat Al",
          bookCta: "Ücretsiz Analiz Randevusu Oluştur",
          waMsg: `Merhaba, sitenizdeki greft hesaplama aracından (${active.badge}: ${active.title} — ${active.grafts}${fromOutOfTown ? ", Şehir Dışı VIP Paket" : ""}) için net 2026 saç ekimi fiyat bilgisi ve ücretsiz fotoğraf analizi almak istiyorum.`,
        };

  return (
    <div className="rounded-3xl border border-gold/30 bg-card p-6 sm:p-10 shadow-2xl">
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs tracking-[0.24em] text-gold uppercase font-medium">
          <Sparkles size={14} aria-hidden="true" />
          {ui.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl text-foreground">
          {ui.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{ui.subtitle}</p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage) => {
          const isSelected = stage.id === active.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              aria-pressed={isSelected}
              className={`rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-gold bg-gold/10 shadow-lg ring-1 ring-gold/40"
                  : "border-line bg-background/60 hover:border-gold/40"
              }`}
            >
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                  isSelected
                    ? "bg-gold text-white dark:text-black"
                    : "bg-card text-gold border border-line"
                }`}
              >
                {stage.badge}
              </span>
              <p className="mt-2.5 font-medium text-sm text-foreground leading-snug">
                {stage.title}
              </p>
              <p className="mt-1.5 text-xs text-muted line-clamp-2 leading-relaxed">
                {stage.desc}
              </p>
            </button>
          );
        })}
      </div>

      <label className="mt-6 flex cursor-pointer items-start sm:items-center gap-3 rounded-2xl border border-line bg-background/50 p-4 text-xs sm:text-sm text-foreground/90 hover:border-gold/40 transition-colors">
        <input
          type="checkbox"
          checked={fromOutOfTown}
          onChange={(e) => setFromOutOfTown(e.target.checked)}
          className="mt-0.5 sm:mt-0 h-4 w-4 accent-[var(--gold)] rounded"
        />
        <span>{ui.outOfTownLabel}</span>
      </label>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 rounded-2xl border border-gold/25 bg-background/80 p-6 sm:p-8">
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-card/60 p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted">
              {ui.estimatedGrafts}
            </p>
            <p className="mt-1.5 font-display text-3xl text-gold">
              {active.grafts}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-card/60 p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted">
              {ui.recommendedMethod}
            </p>
            <p className="mt-1.5 font-medium text-sm sm:text-base text-foreground">
              {active.method}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-card/60 p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted">
              {ui.opDuration}
            </p>
            <p className="mt-1.5 font-medium text-sm sm:text-base text-foreground">
              {active.duration}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-card/60 p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted">
              {ui.sessionPlan}
            </p>
            <p className="mt-1.5 font-medium text-sm sm:text-base text-foreground">
              {active.sessions}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-line pt-6 lg:pt-0 lg:pl-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {ui.includedTitle}
            </p>
            <ul className="mt-3 space-y-2.5">
              {ui.included.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted leading-relaxed">
                  <CheckCircle2 size={15} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={whatsappHref(whatsapp, ui.waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-transform hover:scale-[1.02]"
            >
              {ui.waCta}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link
              href={localizedPath(lang, "/randevu")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3 text-xs sm:text-sm font-medium text-foreground hover:bg-gold hover:text-black transition-colors"
            >
              {ui.bookCta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

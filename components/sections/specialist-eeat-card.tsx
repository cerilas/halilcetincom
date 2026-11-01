import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, MapPin, ShieldCheck } from "lucide-react";
import { localizedPath, whatsappHref } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

export function SpecialistEeatCard({
  content,
  lang = "tr",
}: {
  content: SiteContent;
  lang?: string;
}) {
  const labels =
    lang === "en"
      ? {
          badge: "Medically Reviewed & Supervised Protocol",
          name: "Hair Transplant Specialist Halil Çetin",
          role: "Founder · 24+ Years Clinical Experience · 21,000+ Operations",
          bio: "All hair, beard, and eyebrow restoration protocols at our Gaziantep Şehitkamil VIP clinic are personally planned and supervised by Halil Çetin using Sapphire FUE, DHI (Choi Pen), and Gold micro-surgical standards.",
          trust1: "ISHRS Standards & Sterile Clinical Protocol",
          trust2: "Şehitkamil / Gaziantep — VIP Medical Center",
          profileBtn: "About Halil Çetin",
          bookBtn: "Free Hair Analysis",
        }
      : lang === "ar"
      ? {
          badge: "مراجعة طبية وبروتوكول معتمد",
          name: "أخصائي زراعة الشعر خليل جتين",
          role: "المؤسس · +24 عاماً من الخبرة · +21,000 عملية ناجحة",
          bio: "يتم التخطيط والإشراف المباشر على جميع عمليات زراعة الشعر واللحية والحواجب في عيادتنا في شهيت كامل / غازي عنتاب من قبل الأخصائي خليل جتين وفق أحدث تقنيات السفير FUE و DHI والذهبية.",
          trust1: "معايير ISHRS الدولية وبروتوكول تعقيم كامل",
          trust2: "شهيت كامل / غازي عنتاب — مركز طبي VIP",
          profileBtn: "من هو خليل جتين",
          bookBtn: "تحليل مجاني للشعر",
        }
      : {
          badge: "Uzman Klinik İncelemesi & Tıbbi Protokol Onayı",
          name: "Saç Ekim Uzmanı Halil Çetin",
          role: "Kurucu Uzman · 24+ Yıl Klinik Tecrübe · 21.000+ Başarılı Ekim",
          bio: "Gaziantep Şehitkamil'deki VIP merkezimizde uygulanan tüm Safir FUE, DHI (Choi Pen), Gold ve Tıraşsız saç ekimi operasyonları; donör koruma, maksimum greft canlılığı ve yüz anatomisine uyumlu altın oran saç çizgisi prensibiyle Halil Çetin liderliğinde yürütülmektedir.",
          trust1: "ISHRS Standartlarında Tek Kullanımlık Steril Protokol",
          trust2: "Mücahitler Mah. Atay Plaza, Şehitkamil / Gaziantep",
          profileBtn: "Halil Çetin Kimdir?",
          bookBtn: "Ücretsiz Saç Analizi Al",
        };

  return (
    <aside
      aria-label={labels.badge}
      className="mt-14 rounded-3xl border border-gold/25 bg-card p-6 sm:p-8 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start">
        <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border border-gold/40">
          <Image
            src="/sac-ekim-uzmani-halil-cetin-portre.jpg"
            alt="Gaziantep Saç Ekim Uzmanı Halil Çetin"
            fill
            sizes="112px"
            className="object-cover object-top"
          />
        </div>

        <div className="flex-1">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-medium tracking-wider text-gold uppercase">
            <ShieldCheck size={13} aria-hidden="true" />
            {labels.badge}
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl text-foreground">
            {labels.name}
          </h2>
          <p className="mt-1 text-xs font-medium tracking-wide text-gold">
            {labels.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{labels.bio}</p>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted/90">
            <span className="inline-flex items-center gap-1.5">
              <Award size={14} className="text-gold shrink-0" aria-hidden="true" />
              {labels.trust1}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-gold shrink-0" aria-hidden="true" />
              {labels.trust2}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={localizedPath(lang, "/halil-cetin-kimdir")}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background px-4 py-2 text-xs font-medium text-foreground hover:border-gold/50 hover:text-gold transition-colors"
            >
              {labels.profileBtn}
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref(
                content.clinic.whatsapp,
                content.ui.whatsappAnalysis
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-bold text-white dark:text-black hover:bg-gold-soft transition-colors"
            >
              {labels.bookBtn}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return buildPageMetadata({
    lang,
    path: "/cerez-politikasi",
    title: "Çerez Politikası",
    description:
      "Halil Çetin Saç Ekim Merkezi web sitesinin çerez (cookie) kullanım politikası ve yönetim ayarları.",
  });
}

export default async function CerezPolitikasiPage({ params }: Props) {
  const { lang } = await params;
  const content = await getContent(lang);

  return (
    <SiteShell content={content}>
      <article className="min-h-screen pt-32 pb-20 px-5 max-w-4xl mx-auto">
        <Breadcrumbs
          lang={lang}
          className="mb-8"
          items={[
            { name: "Ana Sayfa", path: "/" },
            { name: "Çerez Politikası", path: "/cerez-politikasi" },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-display mb-8">
          Çerez Politikası
        </h1>
        <div className="prose dark:prose-invert prose-gold max-w-none text-muted leading-relaxed">
          <p>
            Halil Çetin Saç Ekim Merkezi (&quot;Klinik&quot;) olarak, çevrimiçi mecralarımızı ziyaretleriniz sırasında sizlerin deneyimini geliştirmek için çerezler, pikseller ve benzeri teknolojilerden yararlanmaktayız.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">1. Çerez Nedir?</h2>
          <p>
            Çerezler (Cookies), bir web sitesini ziyaret ettiğinizde cihazınıza (bilgisayar, tablet veya telefon) kaydedilen küçük metin dosyalarıdır. Çerezler, web sitesinin daha verimli çalışmasını, sizin tercihlerinizi hatırlamasını ve size daha iyi bir kullanıcı deneyimi sunmasını sağlar.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">2. Hangi Çerezleri Kullanıyoruz?</h2>
          <ul>
            <li>
              <strong>Zorunlu Çerezler:</strong> Sitenin düzgün çalışması ve güvenliği için mutlaka gerekli olan çerezlerdir.
            </li>
            <li>
              <strong>Performans ve Analiz Çerezleri:</strong> Sitemizin nasıl kullanıldığını analiz etmemize ve performansını iyileştirmemize yardımcı olan çerezlerdir (örneğin; ziyaretçi sayısı, en çok ziyaret edilen sayfalar). <em>Bu veriler anonim olarak kendi sunucularımızda işlenmektedir.</em>
            </li>
          </ul>

          <h2 className="text-xl text-foreground mt-8 mb-4">3. Çerez Yönetimi</h2>
          <p>
            Kullandığınız tarayıcının ayarlarını değiştirerek çerezleri reddedebilir veya silebilirsiniz. Ancak zorunlu çerezleri reddetmeniz durumunda sitemizin bazı fonksiyonları düzgün çalışmayabilir.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}

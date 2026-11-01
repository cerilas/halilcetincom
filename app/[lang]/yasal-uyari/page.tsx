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
    path: "/yasal-uyari",
    title: "Yasal Uyarı",
    description:
      "Halil Çetin Saç Ekim Merkezi web sitesinde yer alan tıbbi bilgilendirmelere ilişkin yasal uyarı.",
  });
}

export default async function YasalUyariPage({ params }: Props) {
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
            { name: "Yasal Uyarı", path: "/yasal-uyari" },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-display mb-8">Yasal Uyarı</h1>
        <div className="prose dark:prose-invert prose-gold max-w-none text-muted leading-relaxed">
          <p>
            Halil Çetin Saç Ekim Merkezi (&quot;Klinik&quot;) web sitesinde (halilcetinsacekimi.com) yer alan tüm metinler, fotoğraflar, videolar, makaleler ve diğer içerikler yalnızca genel bilgilendirme amacı taşımaktadır.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">1. Tıbbi Tavsiye Değildir</h2>
          <p>
            Sitede okuduğunuz veya izlediğiniz hiçbir içerik bir hekimin muayenesi, tıbbi teşhisi veya tedavisi yerine geçemez. Sağlığınızla ilgili her türlü durum için öncelikle uzman bir doktora başvurmanız gerekmektedir.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">2. Sonuç Garantisi Verilmez</h2>
          <p>
            Sitede paylaşılan &quot;öncesi ve sonrası&quot; fotoğrafları, videoları veya hasta yorumları kişisel sonuçları yansıtmakta olup, her hastanın metabolizması, cilt yapısı, genetik mirası ve iyileşme süreci farklı olduğundan; aynı sonuçların diğer hastalarda da elde edileceğine dair bir taahhüt veya garanti oluşturmaz.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">3. Sorumluluğun Reddi</h2>
          <p>
            Web sitesinde sunulan bilgilerin yanlış anlaşılmasından, uygulanmasından veya siteye erişimden doğabilecek doğrudan ya da dolaylı maddi ve manevi zararlardan Kliniğimiz ve Saç Ekim Uzmanı Halil Çetin sorumlu tutulamaz.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}

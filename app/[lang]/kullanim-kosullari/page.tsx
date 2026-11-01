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
    path: "/kullanim-kosullari",
    title: "Kullanım Koşulları",
    description:
      "Halil Çetin Saç Ekim Merkezi web sitesini ziyaret eden kullanıcılarımız için genel kullanım koşulları.",
  });
}

export default async function KullanimKosullariPage({ params }: Props) {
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
            { name: "Kullanım Koşulları", path: "/kullanim-kosullari" },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-display mb-8">
          Kullanım Koşulları
        </h1>
        <div className="prose dark:prose-invert prose-gold max-w-none text-muted leading-relaxed">
          <p>
            Lütfen sitemizi kullanmadan önce bu &apos;Kullanım Koşulları&apos;nı dikkatlice okuyunuz. Sitemizi kullanan ve sitemiz üzerinden hizmet alan tüm ziyaretçilerimiz bu şartları kabul etmiş sayılır.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">1. Hizmetin Kapsamı</h2>
          <p>
            Halil Çetin Saç Ekim Merkezi tarafından web sitesi üzerinden sunulan hizmetler; genel olarak tıbbi bilgilendirme ve kullanıcıların kliniğimiz ile iletişim kurabilmesini sağlamak amacı taşımaktadır. Sitede yer alan hiçbir bilgi hekim muayenesi veya teşhisin yerine geçmez.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">2. Telif Hakları</h2>
          <p>
            Sitemizde yer alan tüm içerikler, metinler, görseller, logolar ve videolar Halil Çetin Saç Ekim Merkezi&apos;ne aittir veya lisanslı olarak kullanılmaktadır. İzinsiz kopyalanması, çoğaltılması veya başka mecralarda yayınlanması yasaktır.
          </p>

          <h2 className="text-xl text-foreground mt-8 mb-4">3. Sorumluluk Reddi</h2>
          <p>
            Web sitesindeki bilgilerin güncelliği ve doğruluğu konusunda azami özen gösterilmekle birlikte, sitede oluşabilecek yazım hataları veya teknik aksaklıklardan dolayı doğrudan ya da dolaylı oluşabilecek zararlardan Kliniğimiz sorumlu tutulamaz.
          </p>
        </div>
      </article>
    </SiteShell>
  );
}

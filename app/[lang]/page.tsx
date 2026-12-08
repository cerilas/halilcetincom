import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { buildPageMetadata, faqJsonLd, JsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/layout/site-shell";
import { HomeView } from "@/components/sections/home-view";

export const revalidate = 300;

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const content = await getContent(lang);

  return buildPageMetadata({
    lang,
    path: "/",
    title: content.seo.title,
    description: content.seo.description,
    keywords: content.seo.keywords,
    absoluteTitle: true,
  });
}

export default async function HomePage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const content = await getContent(lang);

  return (
    <SiteShell content={content} lang={lang}>
      <JsonLd data={faqJsonLd(content)} />
      <HomeView content={content} lang={lang} />
    </SiteShell>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { unstable_cache } from "next/cache";
import { Toaster } from "sonner";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/utils";
import { knowledgeGraphJsonLd, OG_LOCALE_MAP } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { CookieBanner } from "@/components/ui/cookie-banner";
import { ThemeProvider } from "@/components/theme-provider";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import "@/app/globals.css";

export const revalidate = 3600;

export function generateStaticParams() {
  return [{ lang: "tr" }, { lang: "en" }, { lang: "ar" }];
}

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const content = await getContent(lang);
  const url = siteUrl();
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

  return {
    metadataBase: new URL(url),
    title: {
      default: content.seo.title,
      template: `%s | ${content.clinic.name}`,
    },
    description: content.seo.description,
    keywords: content.seo.keywords,
    authors: [{ name: content.clinic.doctorName, url: `${url}/halil-cetin-kimdir` }],
    creator: content.clinic.doctorName,
    publisher: content.clinic.legalName,
    category: "Medical & Health",
    openGraph: {
      type: "website",
      locale: OG_LOCALE_MAP[lang] || "tr_TR",
      siteName: "Halil Çetin Saç Ekim Merkezi - Gaziantep",
      title: content.seo.title,
      description: content.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: content.seo.title,
      description: content.seo.description,
    },
    ...(googleVerification
      ? {
          verification: {
            google: googleVerification,
          },
        }
      : {}),
    robots: {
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

const getTheme = unstable_cache(
  async () => {
    try {
      const s = await prisma.siteSettings.findUnique({ where: { id: "default" } });
      return s ? JSON.parse(s.themeConfig) : null;
    } catch {
      return null;
    }
  },
  ["site-theme"],
  { tags: ["layout"] }
);

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const content = await getContent(lang);
  const schemaGraph = knowledgeGraphJsonLd(content, lang);
  const theme = await getTheme();

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <head>
        <meta name="geo.region" content="TR-27" />
        <meta name="geo.placename" content="Şehitkamil, Gaziantep" />
        <meta name="geo.position" content="37.0748307;37.3705138" />
        <meta name="ICBM" content="37.0748307, 37.3705138" />
        {theme && (
          <style
            dangerouslySetInnerHTML={{
              __html: `
              html:not(.dark) {
                ${theme.background ? `--background: ${theme.background};` : ""}
                ${theme.foreground ? `--foreground: ${theme.foreground};` : ""}
                ${theme.gold ? `--gold: ${theme.gold};` : ""}
                ${theme.goldSoft ? `--gold-soft: ${theme.goldSoft};` : ""}
              }
            `,
            }}
          />
        )}
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KMNBGHWJ"
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KMNBGHWJ');
          `}
        </Script>

        {/* Authoritative Entity Knowledge Graph (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />

        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <CookieBanner />
          <AnalyticsTracker />
          {children}
          <a
            href={`https://wa.me/${content.clinic.whatsapp}?text=${encodeURIComponent(content.ui.whatsappCta)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl dark:shadow-black/50"
            aria-label={content.ui.whatsappAria}
          >
            <Image
              src="/whatsapp.png"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              sizes="32px"
              loading="lazy"
              className="h-8 w-8 object-contain"
            />
          </a>
          <Toaster position="top-center" richColors theme="system" />
        </ThemeProvider>
      </body>
    </html>
  );
}

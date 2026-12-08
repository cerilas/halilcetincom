import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import type { SiteContent } from "@/lib/types";
import { inferLang } from "@/lib/utils";

export function SiteShell({
  content,
  lang,
  children,
}: {
  content: SiteContent;
  lang?: string;
  children: React.ReactNode;
}) {
  const activeLang = lang ?? inferLang(content.ui.appointment);

  return (
    <>
      <ScrollProgress />
      <Header
        headerLinks={content.headerLinks}
        whatsapp={content.clinic.whatsapp}
        appointmentLabel={content.ui.appointment}
        whatsappCta={content.ui.whatsappCta}
        whatsappAria={content.ui.whatsappAria}
      />
      <main className="flex-1">{children}</main>
      <Footer content={content} lang={activeLang} />
    </>
  );
}

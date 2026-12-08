"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, localizedPath } from "@/lib/utils";
import { GlareButton } from "./glare-button";

export function CookieBanner() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  const locale =
    pathname?.startsWith("/en/") || pathname === "/en"
      ? "en"
      : pathname?.startsWith("/ar/") || pathname === "/ar"
      ? "ar"
      : "tr";

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const consent = localStorage.getItem("cookie-consent");
        if (!consent) {
          setIsVisible(true);
        }
      } catch {}
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("cookie-consent", "accepted");
    } catch {}
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem("cookie-consent", "declined");
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const copy =
    locale === "en"
      ? {
          close: "Close",
          eyebrow: "Privacy & Cookies",
          title: "We Respect Your Privacy",
          body: "We use cookies to improve clinical navigation and analyze traffic. Review our ",
          link: "Cookie Policy",
          suffix: ".",
          accept: "Accept All",
          decline: "Essential Only",
        }
      : locale === "ar"
      ? {
          close: "إغلاق",
          eyebrow: "الخصوصية وملفات الارتباط",
          title: "نحن نحترم خصوصيتك",
          body: "نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتحليل الزيارات. يمكنك مراجعة ",
          link: "سياسة ملفات الارتباط",
          suffix: ".",
          accept: "قبول الكل",
          decline: "الضرورية فقط",
        }
      : {
          close: "Kapat",
          eyebrow: "Gizlilik & Çerezler",
          title: "Deneyiminizi Kişiselleştiriyoruz",
          body: "Size daha iyi hizmet verebilmek ve site trafiğini analiz etmek için çerezler kullanıyoruz. Detaylı bilgi için ",
          link: "Çerez Politikamızı",
          suffix: " inceleyebilirsiniz.",
          accept: "Tümünü Kabul Et",
          decline: "Yalnızca Gerekli",
        };

  return (
    <div
      role="region"
      aria-label={copy.eyebrow}
      className="fixed bottom-0 left-0 right-0 z-[999] p-4 sm:p-6 pointer-events-none md:bottom-6 md:left-6 md:right-auto"
    >
      <div
        className={cn(
          "pointer-events-auto relative w-full max-w-md overflow-hidden rounded-2xl border border-line bg-background/95 p-6 md:backdrop-blur-xl shadow-2xl"
        )}
      >
        <button
          type="button"
          onClick={handleDecline}
          className="absolute right-4 top-4 text-muted hover:text-foreground transition-colors"
          aria-label={copy.close}
        >
          <X size={16} aria-hidden="true" />
        </button>

        <div className="mb-4">
          <p className="text-xs tracking-[0.2em] text-gold uppercase mb-2 font-medium">
            {copy.eyebrow}
          </p>
          <p className="font-display text-lg mb-2 text-foreground">{copy.title}</p>
          <p className="text-sm text-muted leading-relaxed">
            {copy.body}
            <Link
              href={localizedPath(locale, "/cerez-politikasi")}
              className="text-gold hover:underline"
            >
              {copy.link}
            </Link>
            {copy.suffix}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
          <GlareButton
            type="button"
            onClick={handleAccept}
            className="w-full bg-gold text-white font-bold dark:text-black dark:font-medium py-2 px-4"
          >
            {copy.accept}
          </GlareButton>
          <button
            type="button"
            onClick={handleDecline}
            className="w-full rounded-xl border border-line bg-card/50 px-4 py-2.5 text-sm hover:bg-line transition-colors text-foreground"
          >
            {copy.decline}
          </button>
        </div>
      </div>
    </div>
  );
}

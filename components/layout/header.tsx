"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn, localizedPath } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LanguageSwitcher } from "@/components/ui/language-switcher";

type HeaderProps = {
  headerLinks: { href: string; label: string }[];
  whatsapp: string;
  appointmentLabel: string;
  whatsappCta: string;
  whatsappAria: string;
};

export function Header({
  headerLinks,
  whatsapp,
  appointmentLabel,
  whatsappCta,
  whatsappAria,
}: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const locales = ["tr", "en", "ar"];
  const currentLocale =
    locales.find((l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`) || "tr";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname.startsWith("/admin") || pathname.startsWith("/yonetim")) return null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        isScrolled
          ? "bg-background/95 dark:bg-background/80 md:backdrop-blur-md border-b border-line"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href={localizedPath(currentLocale, "/")}
          className="flex items-center hover:opacity-80 transition-opacity"
        >
          <Image
            src="/DARK-BG.png"
            alt="Halil Çetin Saç Ekim Merkezi Gaziantep"
            width={168}
            height={56}
            sizes="168px"
            className="hidden h-14 w-auto dark:block"
          />
          <Image
            src="/LIGHT-BG.png"
            alt="Halil Çetin Saç Ekim Merkezi Gaziantep"
            width={168}
            height={56}
            sizes="168px"
            className="block h-14 w-auto dark:hidden"
          />
        </Link>

        <nav
          aria-label={
            currentLocale === "en"
              ? "Main navigation"
              : currentLocale === "ar"
              ? "القائمة الرئيسية"
              : "Ana menü"
          }
          className="hidden items-center gap-0.5 rounded-full border border-line bg-background dark:bg-background/70 px-2 py-1.5 md:backdrop-blur-md md:flex"
        >
          {headerLinks.map((link) => {
            const href = localizedPath(currentLocale, link.href);
            const isActive =
              link.href === "/"
                ? pathname === href
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={link.href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs tracking-wide text-muted transition-colors hover:text-foreground",
                  isActive && "bg-black/5 dark:bg-white/5 text-foreground font-medium"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link
            href={localizedPath(currentLocale, "/randevu")}
            className="flex items-center justify-center rounded-full bg-gold px-5 py-2 text-sm font-bold text-white transition-all hover:bg-gold-soft dark:text-black"
          >
            {appointmentLabel}
          </Link>
          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappCta)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={whatsappAria}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] transition-transform hover:scale-105"
          >
            <Image
              src="/whatsapp.png"
              alt=""
              width={20}
              height={20}
              sizes="20px"
              className="h-5 w-5 object-contain"
            />
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-full border border-line bg-background dark:bg-background/70 p-2"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={
              currentLocale === "en"
                ? "Toggle navigation menu"
                : currentLocale === "ar"
                ? "فتح القائمة"
                : "Menüyü aç veya kapat"
            }
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile menu"
          className="mx-5 rounded-2xl border border-line bg-background/95 p-4 shadow-xl md:backdrop-blur-xl md:hidden"
        >
          <div className="mb-4 flex justify-center">
            <LanguageSwitcher />
          </div>
          {headerLinks.map((link) => (
            <Link
              key={link.href}
              href={localizedPath(currentLocale, link.href)}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
            <Link
              href={localizedPath(currentLocale, "/randevu")}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-white dark:text-black"
            >
              {appointmentLabel}
            </Link>
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappCta)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white"
            >
              <Image
                src="/whatsapp.png"
                alt=""
                width={18}
                height={18}
                sizes="18px"
                className="h-4 w-4 object-contain"
              />
              {whatsappAria}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

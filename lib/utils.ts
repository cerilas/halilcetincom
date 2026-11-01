import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://halilcetinsacekimi.com").replace(/\/+$/, "");
}

export function localizedPath(lang: string, path: string = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const clean = normalized === "/" ? "/" : normalized.replace(/\/+$/, "");
  if (!lang || lang === "tr") {
    return clean;
  }
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

export function slugifyTr(text: string) {
  return text
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/Ş/g, "s")
    .replace(/Ğ/g, "g")
    .replace(/Ü/g, "u")
    .replace(/Ö/g, "o")
    .replace(/Ç/g, "c")
    .toLowerCase()
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\?/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function whatsappHref(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, "");
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : "";
  return `https://wa.me/${digits}${text}`;
}

export function inferLang(appointmentLabel?: string): string {
  if (!appointmentLabel) return "tr";
  if (/[\u0600-\u06FF]/.test(appointmentLabel)) return "ar";
  if (/book|appointment/i.test(appointmentLabel)) return "en";
  return "tr";
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["tr", "en", "ar"];

const LEGACY_PATH_REDIRECTS: Record<string, string> = {
  "/süreç": "/surec",
  "/s%C3%BCre%C3%A7": "/surec",
  "/s%c3%bcre%c3%a7": "/surec",
  "/tedaviler/safir-fue-sac-ekimi": "/tedaviler/safir-fue",
  "/tedaviler/fue-hair-transplant": "/tedaviler/fue-sac-ekimi",
  "/tedaviler/dhi-hair-transplant": "/tedaviler/dhi-sac-ekimi",
  "/tedaviler/sapphire-fue": "/tedaviler/safir-fue",
  "/tedaviler/beard-transplant": "/tedaviler/sakal-ekimi",
  "/bilgi-bankasi/i-skenderun-sac-ekimi": "/bilgi-bankasi/iskenderun-sac-ekimi",
  "/bilgi-bankasi/i-slahiye-sac-ekimi": "/bilgi-bankasi/islahiye-sac-ekimi",
};

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Redirect legacy /admin routes cleanly into /yonetim/icerik
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.redirect(new URL(`/yonetim/icerik${search}`, request.url), {
      status: 308,
    });
  }

  // 2. Skip api, _next, yonetim, and static files
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/yonetim") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 3. Permanent 308 redirect for explicit /tr prefix -> clean root URLs
  if (pathname === "/tr" || pathname.startsWith("/tr/")) {
    const cleanTrPath = pathname.replace(/^\/tr/, "") || "/";
    const mapped = LEGACY_PATH_REDIRECTS[cleanTrPath] ?? cleanTrPath;
    return NextResponse.redirect(new URL(`${mapped}${search}`, request.url), {
      status: 308,
    });
  }

  // 4. Permanent 308 redirects for legacy/corrupted slugs across all locales
  const matchedLocale = locales.find(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (matchedLocale) {
    const subPath = pathname.slice(matchedLocale.length + 1) || "/";
    if (LEGACY_PATH_REDIRECTS[subPath]) {
      return NextResponse.redirect(
        new URL(`/${matchedLocale}${LEGACY_PATH_REDIRECTS[subPath]}${search}`, request.url),
        { status: 308 }
      );
    }
    return NextResponse.next();
  }

  if (LEGACY_PATH_REDIRECTS[pathname]) {
    return NextResponse.redirect(
      new URL(`${LEGACY_PATH_REDIRECTS[pathname]}${search}`, request.url),
      { status: 308 }
    );
  }

  // 5. Default locale (tr) clean URL rewrite -> /tr/...
  return NextResponse.rewrite(new URL(`/tr${pathname}`, request.url));
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

import { NextResponse, type NextRequest } from "next/server";
import { locales } from "@/lib/i18n/config";
import { negotiateLocale } from "@/lib/i18n/negotiate";

/**
 * Redirects every path without a locale prefix to the visitor's preferred
 * locale, detected from the `Accept-Language` header (Spanish by default).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocalePrefix) return;

  const locale = negotiateLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next.js internals, API routes and any file with an extension
  // (favicon.ico, robots.txt, sitemap.xml, images...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

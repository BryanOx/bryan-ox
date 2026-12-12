import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "./i18n/config";

/** Locale-less paths of every public page, used by metadata and the sitemap. */
export const publicPaths = ["", "/projects", "/contact", "/cgo/privacy"] as const;

export type PublicPath = (typeof publicPaths)[number];

/** Canonical URL plus hreflang alternates for a page in every locale. */
export function localizedAlternates(
  locale: Locale,
  path: PublicPath,
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/${defaultLocale}${path}`;
  return { canonical: `/${locale}${path}`, languages };
}

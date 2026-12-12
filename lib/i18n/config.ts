export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Human-readable names shown in the language switcher. */
export const localeLabels: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

/** BCP 47 tags used for `<html lang>` and OpenGraph. */
export const localeTags: Record<Locale, string> = {
  es: "es-UY",
  en: "en-US",
};

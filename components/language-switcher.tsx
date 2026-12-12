"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  label: string;
}

/** Swaps the locale segment of the current path, keeping the rest intact. */
function pathForLocale(pathname: string, locale: Locale) {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/") || `/${locale}`;
}

export function LanguageSwitcher({ currentLocale, label }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${currentLocale}`;

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 text-xs font-medium">
        {locales.map((locale) => {
          const active = locale === currentLocale;
          return (
            <li key={locale}>
              <Link
                href={pathForLocale(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? "true" : undefined}
                title={localeLabels[locale]}
                className={`block rounded-full px-2.5 py-1 uppercase transition-colors ${
                  active
                    ? "bg-surface-2 text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span className="sr-only">{localeLabels[locale]}</span>
                <span aria-hidden="true">{locale}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

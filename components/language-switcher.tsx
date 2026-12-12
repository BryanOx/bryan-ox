"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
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
      <ul className="flex items-center gap-1.5 text-base">
        {locales.map((locale, index) => {
          const active = locale === currentLocale;
          return (
            <Fragment key={locale}>
              {index > 0 ? (
                <li aria-hidden="true" className="text-muted">
                  /
                </li>
              ) : null}
              <li>
                <Link
                  href={pathForLocale(pathname, locale)}
                  hrefLang={locale}
                  lang={locale}
                  aria-current={active ? "true" : undefined}
                  title={localeLabels[locale]}
                  className={`uppercase decoration-2 underline-offset-[6px] hover:underline ${
                    active ? "font-semibold text-foreground" : "text-muted"
                  }`}
                >
                  <span className="sr-only">{localeLabels[locale]}</span>
                  <span aria-hidden="true">{locale}</span>
                </Link>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </nav>
  );
}

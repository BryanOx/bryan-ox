import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { LanguageSwitcher } from "./language-switcher";
import { LogoMark } from "./logo-mark";
import { ThemeToggle } from "./theme-toggle";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

const jokeId = "theme-joke";

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  return (
    <header className="mx-auto w-full max-w-[1200px] px-5 pt-6 sm:px-8 sm:pt-7">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <Link
          href={`/${locale}`}
          aria-label={`${dict.nav.home}, Bryan Oxley`}
          className="flex items-center gap-3 font-display text-[26px] font-black leading-none tracking-wide text-foreground"
        >
          <LogoMark size={32} className="shrink-0" />
          BRYAN OXLEY
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <LanguageSwitcher
            currentLocale={locale}
            label={dict.languageSwitcher.label}
          />
          <ThemeToggle
            label={dict.theme.modern}
            classicLabel={dict.theme.classic}
            modernLabel={dict.theme.modern}
            describedBy={jokeId}
          />
        </div>
      </div>
      <p
        id={jokeId}
        className="mt-3 text-[13px] text-muted sm:text-right"
      >
        <span className="modern:hidden">{dict.theme.classicJoke}</span>
        <span className="hidden modern:inline">{dict.theme.modernJoke}</span>
      </p>
    </header>
  );
}

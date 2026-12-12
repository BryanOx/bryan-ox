import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { LanguageSwitcher } from "./language-switcher";
import { NavLinks, type NavItem } from "./nav-links";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const items: NavItem[] = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5">
        <Link
          href={`/${locale}`}
          className="font-mono text-sm font-semibold tracking-tight text-foreground"
        >
          bryan<span className="text-accent">.</span>oxley
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <nav aria-label={dict.nav.label}>
            <NavLinks items={items} />
          </nav>
          <LanguageSwitcher
            currentLocale={locale}
            label={dict.languageSwitcher.label}
          />
        </div>
      </div>
    </header>
  );
}

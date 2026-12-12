import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { InlineScript } from "@/components/inline-script";
import { fontVariables } from "@/lib/fonts";
import { defaultLocale, localeTags } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/dictionaries/en";
import { es } from "@/lib/i18n/dictionaries/es";
import { themeInitScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: `404 · ${es.notFound.title} / ${en.notFound.title}`,
};

const buttonClass =
  "inline-flex min-h-11 items-center rounded-lg px-5 text-[15px] font-semibold";

/**
 * Rendered for URLs that match no route at all. The root layout lives under
 * the dynamic `[locale]` segment, so this page is bilingual and standalone.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang={localeTags[defaultLocale]}
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body className="flex min-h-full items-center justify-center px-5">
        <main className="max-w-xl py-24">
          <p className="font-pixel text-sm text-muted">404</p>
          <h1 className="mt-3 font-display text-6xl font-black leading-[0.9] text-foreground">
            {es.notFound.title}
          </h1>
          <p className="mt-3 text-muted">{es.notFound.description}</p>
          <p
            className="mt-8 font-display text-4xl font-black leading-none text-foreground"
            lang="en"
          >
            {en.notFound.title}
          </p>
          <p className="mt-3 text-muted" lang="en">
            {en.notFound.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/es" className={`${buttonClass} bg-solid text-on-solid`}>
              {es.notFound.backHome}
            </Link>
            <Link
              href="/en"
              lang="en"
              className={`${buttonClass} border-2 border-foreground text-foreground`}
            >
              {en.notFound.backHome}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

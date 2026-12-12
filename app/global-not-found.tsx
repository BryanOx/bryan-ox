import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { defaultLocale, localeTags } from "@/lib/i18n/config";
import { en } from "@/lib/i18n/dictionaries/en";
import { es } from "@/lib/i18n/dictionaries/es";

export const metadata: Metadata = {
  title: `404 · ${es.notFound.title} / ${en.notFound.title}`,
};

/**
 * Rendered for URLs that match no route at all. The root layout lives under
 * the dynamic `[locale]` segment, so this page is bilingual and standalone.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang={localeTags[defaultLocale]}
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-full items-center justify-center px-5">
        <main className="max-w-md py-24">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            {es.notFound.title}
          </h1>
          <p className="mt-2 text-muted">{es.notFound.description}</p>
          <p className="mt-6 text-xl font-semibold tracking-tight" lang="en">
            {en.notFound.title}
          </p>
          <p className="mt-2 text-muted" lang="en">
            {en.notFound.description}
          </p>
          <div className="mt-8 flex gap-3 text-sm font-medium">
            <Link
              href="/es"
              className="rounded-full border border-border bg-surface px-5 py-2.5 transition-colors hover:border-accent/60"
            >
              {es.notFound.backHome}
            </Link>
            <Link
              href="/en"
              lang="en"
              className="rounded-full border border-border bg-surface px-5 py-2.5 transition-colors hover:border-accent/60"
            >
              {en.notFound.backHome}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}

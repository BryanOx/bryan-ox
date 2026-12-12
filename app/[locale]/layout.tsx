import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { InlineScript } from "@/components/inline-script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fontVariables } from "@/lib/fonts";
import { hasLocale, locales, localeTags } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { themeInitScript } from "@/lib/theme";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s · ${site.name}`,
    },
    description: dict.meta.description,
    authors: [{ name: site.name, url: site.githubUrl }],
    creator: site.name,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: localeTags[locale].replace("-", "_"),
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeTags[l].replace("-", "_")),
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html
      lang={localeTags[locale]}
      className={`${fontVariables} h-full antialiased`}
      // The inline theme script sets `data-theme` before hydration.
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitScript} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-solid focus:px-4 focus:py-2 focus:text-on-solid"
        >
          {dict.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main
          id="main"
          className="mx-auto w-full max-w-[1200px] flex-1 px-5 pb-20 sm:px-8"
        >
          {children}
        </main>
        <SiteFooter dict={dict} />
      </body>
    </html>
  );
}

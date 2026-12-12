import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCgoPrivacyHtml } from "@/lib/legal";
import { localizedAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cgo/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.cgoPrivacy.title,
    description: dict.cgoPrivacy.description,
    alternates: localizedAlternates(locale, "/cgo/privacy"),
  };
}

export default async function CgoPrivacyPage({
  params,
}: PageProps<"/[locale]/cgo/privacy">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  // Trusted, repository-owned markdown rendered at build time.
  const html = await getCgoPrivacyHtml(locale);

  return (
    <div className="max-w-[72ch] pt-8 sm:pt-12">
      <Link
        href={`/${locale}`}
        className="inline-flex min-h-11 items-center gap-2 font-pixel text-sm text-foreground decoration-2 underline-offset-4 hover:underline"
      >
        <span aria-hidden="true">&larr;</span>
        {dict.nav.backHome}
      </Link>
      <article
        className="legal-prose mt-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

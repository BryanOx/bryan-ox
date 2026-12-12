import type { Metadata } from "next";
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
  // Trusted, repository-owned markdown rendered at build time.
  const html = await getCgoPrivacyHtml(locale);

  return (
    <article
      className="legal-prose mx-auto max-w-3xl py-16 sm:py-20"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { GitHubIcon } from "@/components/icons";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizedAlternates } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.contact.heading,
    description: dict.contact.intro,
    alternates: localizedAlternates(locale, "/contact"),
  };
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
      <div className="animate-fade-up">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          {dict.contact.heading}
        </h1>
        <p className="mt-4 text-lg text-muted">{dict.contact.intro}</p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <GitHubIcon className="size-4" />
          github.com/{site.githubHandle}
        </a>
      </div>
      <div className="relative animate-fade-up [animation-delay:100ms]">
        <ContactForm labels={dict.contact} />
      </div>
    </div>
  );
}

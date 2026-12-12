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
    <div className="grid gap-12 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <h1 className="font-display text-[clamp(3rem,8vw,5.5rem)] font-black leading-[0.9] text-foreground">
          {dict.contact.heading}
        </h1>
        <p className="mt-5 max-w-[45ch] text-lg leading-relaxed text-muted">
          {dict.contact.intro}
        </p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-pixel text-sm text-foreground decoration-2 underline-offset-4 hover:underline"
        >
          <GitHubIcon className="size-4" />
          github.com/{site.githubHandle}
          <span className="sr-only"> ({dict.projects.opensInNewTab})</span>
        </a>
      </div>
      <div className="relative rounded-[20px] bg-panel p-5 sm:p-8">
        <ContactForm labels={dict.contact} />
      </div>
    </div>
  );
}

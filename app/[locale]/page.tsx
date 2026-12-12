import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
} from "@/components/icons";
import { Section } from "@/components/section";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizedAlternates } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { alternates: localizedAlternates(locale, "") };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      {/* Hero */}
      <section className="relative pb-12 pt-20 sm:pt-28">
        <div
          aria-hidden="true"
          className="bg-glow pointer-events-none absolute inset-x-[-20vw] -top-16 -z-10 h-[28rem]"
        />
        <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {dict.hero.eyebrow}
        </p>
        <h1 className="mt-5 animate-fade-up text-4xl font-semibold tracking-tight text-foreground [animation-delay:80ms] sm:text-6xl">
          {dict.hero.greeting}
          <span className="text-gradient mt-2 block text-3xl sm:text-5xl">
            {dict.hero.title}
          </span>
        </h1>
        <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-muted [animation-delay:160ms]">
          {dict.hero.intro}
        </p>
        <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            {dict.hero.primaryCta}
            <ArrowRightIcon className="size-4" />
          </Link>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/60"
          >
            <GitHubIcon className="size-4" />
            {dict.hero.secondaryCta}
            <ArrowUpRightIcon className="size-3.5 text-muted" />
          </a>
        </div>
      </section>

      <Section id="about" heading={dict.about.heading}>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          {dict.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="stack" heading={dict.stack.heading} intro={dict.stack.intro}>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.stack.groups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                {group.title}
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-surface-2 px-3 py-1 text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}

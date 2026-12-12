import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectConsole } from "@/components/console/project-console";
import { ContactForm } from "@/components/contact-form";
import { GitHubIcon } from "@/components/icons";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { projects, toProjectView } from "@/lib/projects";
import { localizedAlternates } from "@/lib/seo";
import { site, stack } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { alternates: localizedAlternates(locale, "") };
}

/** The whole site in one page: hero with the console, then contact. */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const projectViews = projects.map((project) =>
    toProjectView(project, locale, dict.projects.links),
  );

  return (
    <>
      <ProjectConsole
        projects={projectViews}
        labels={{
          ...dict.console,
          comingSoon: dict.projects.comingSoon,
          opensInNewTab: dict.projects.opensInNewTab,
        }}
      >
        <h1 className="font-display text-[clamp(3.25rem,9vw,5.75rem)] font-black leading-[0.9] text-foreground">
          {dict.hero.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          {dict.hero.role}
        </p>
        <ul
          aria-label={dict.hero.stackLabel}
          className="mt-4 flex max-w-[30em] flex-wrap gap-2"
        >
          {stack.map((item, index) => (
            <li
              key={item}
              className={`rounded-md px-3 py-1.5 font-pixel text-[13px] ${
                index === 0
                  ? "bg-solid text-on-solid"
                  : "bg-chip text-foreground"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-solid px-5 text-[15px] font-semibold text-on-solid hover:opacity-90"
          >
            {dict.hero.contactCta}
          </a>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-foreground px-5 text-[15px] font-semibold text-foreground hover:bg-foreground/10"
          >
            <GitHubIcon className="size-4" />
            {dict.hero.githubCta}
            <span className="sr-only"> ({dict.projects.opensInNewTab})</span>
          </a>
        </div>
      </ProjectConsole>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="grid scroll-mt-6 gap-8 pt-20 lg:grid-cols-[1fr_1.3fr] lg:gap-12"
      >
        <div>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(2.75rem,7vw,4.5rem)] font-black leading-[0.9] text-foreground"
          >
            {dict.contact.heading}
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted">
            {dict.contact.intro}
          </p>
        </div>
        <div className="relative rounded-[20px] bg-panel p-5 sm:p-8">
          <ContactForm labels={dict.contact} />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/project-card";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizedAlternates } from "@/lib/seo";
import { projects } from "@/lib/projects";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.projects.heading,
    description: dict.projects.intro,
    alternates: localizedAlternates(locale, "/projects"),
  };
}

export default async function ProjectsPage({
  params,
}: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="py-16 sm:py-24">
      <h1 className="animate-fade-up text-3xl font-semibold tracking-tight sm:text-5xl">
        {dict.projects.heading}
      </h1>
      <p className="mt-4 max-w-2xl animate-fade-up text-lg text-muted [animation-delay:80ms]">
        {dict.projects.intro}
      </p>
      <ul className="mt-12 grid animate-fade-up gap-5 [animation-delay:160ms] md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard
              project={project}
              locale={locale}
              labels={dict.projects}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

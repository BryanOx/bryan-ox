import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/project-card";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { projects, toProjectView } from "@/lib/projects";
import { localizedAlternates } from "@/lib/seo";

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
    <div className="pt-10 sm:pt-14">
      <h1 className="font-display text-[clamp(3rem,8vw,5.5rem)] font-black leading-[0.9] text-foreground">
        {dict.projects.heading}
      </h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
        {dict.projects.intro}
      </p>
      <ul className="mt-12 grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard
              project={toProjectView(project, locale, dict.projects.links)}
              labels={dict.projects}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { resolveProjectHref, type Project } from "@/lib/projects";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  labels: Dictionary["projects"];
}

export function ProjectCard({ project, locale, labels }: ProjectCardProps) {
  const badges = [
    project.type === "client" ? labels.clientWork : null,
    project.status === "comingSoon" ? labels.comingSoon : null,
  ].filter((badge): badge is string => badge !== null);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_8px_40px_-12px] hover:shadow-accent/20">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        {badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
          >
            {badge}
          </span>
        ))}
      </div>

      <p className="mt-3 flex-1 leading-relaxed text-muted">
        {project.summary[locale]}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={labels.tagsLabel}>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.links.map((link) => {
          const href = resolveProjectHref(link, locale);
          const label = labels.links[link.kind];
          const className = link.primary
            ? "inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            : "inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/60";

          if (href.startsWith("/")) {
            return (
              <Link key={link.kind} href={href} className={className}>
                {label}
                <ArrowRightIcon className="size-3.5" />
              </Link>
            );
          }
          return (
            <a
              key={link.kind}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {label}
              <ArrowUpRightIcon className="size-3.5" />
              <span className="sr-only"> ({labels.opensInNewTab})</span>
            </a>
          );
        })}
      </div>
    </article>
  );
}

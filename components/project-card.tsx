import type { CSSProperties } from "react";
import type { ProjectView } from "@/lib/projects";
import { ProjectIcon } from "./project-icon";
import { ProjectLinks } from "./project-links";

interface ProjectCardLabels {
  tagsLabel: string;
  opensInNewTab: string;
}

interface ProjectCardProps {
  project: ProjectView;
  labels: ProjectCardLabels;
}

/**
 * A project with its full details. The cover reuses the home shelf visuals:
 * a cartridge in the classic theme and a digital cover in the modern theme.
 * The `kind` line already says "client work" or "coming soon" when relevant.
 */
export function ProjectCard({ project, labels }: ProjectCardProps) {
  const colors = {
    "--sel": project.color,
    "--sel-ink": project.ink,
  } as CSSProperties;

  return (
    <article className="flex h-full flex-col gap-6 rounded-[20px] bg-panel p-5 sm:flex-row sm:p-6">
      <div aria-hidden="true" className="shrink-0" style={colors}>
        <div
          className="cart cart-static modern:hidden"
          data-coming-soon={project.comingSoon || undefined}
        >
          <span className="cart-label">
            <ProjectIcon name={project.icon} strokeWidth={2.5} className="size-[34px]" />
            <span className="cart-name">{project.name}</span>
          </span>
        </div>
        <div className="tile tile-static hidden modern:block">
          <ProjectIcon name={project.icon} className="tile-art" />
          <span className="tile-name">{project.name}</span>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="font-pixel text-xs text-muted">{project.kind}</p>
        <h2 className="mt-2 font-display text-4xl font-black leading-none text-foreground">
          {project.name}
        </h2>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={labels.tagsLabel}>
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-chip px-2.5 py-1 font-pixel text-[11px] text-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <ProjectLinks links={project.links} opensInNewTab={labels.opensInNewTab} />
        </div>
      </div>
    </article>
  );
}

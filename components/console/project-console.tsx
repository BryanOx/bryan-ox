"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type { ProjectView } from "@/lib/projects";
import { ProjectIcon } from "../project-icon";
import { ProjectLinks } from "../project-links";

export interface ConsoleLabels {
  shelfLabel: string;
  classicNow: string;
  modernNow: string;
  library: string;
  soon: string;
  comingSoon: string;
  opensInNewTab: string;
}

interface ProjectConsoleProps {
  projects: ProjectView[];
  labels: ConsoleLabels;
  /** Hero copy rendered next to the console. */
  children: ReactNode;
}

/** Inline custom property carrying the selected project's color into CSS. */
function colorVars(project: ProjectView): CSSProperties {
  return { "--sel": project.color, "--sel-ink": project.ink } as CSSProperties;
}

/**
 * The home hero: copy on the left, a game console on the right and a shelf of
 * projects below. Picking a cartridge (classic theme) or a cover (modern
 * theme) "loads" that project on the console screen. Both theme variants are
 * rendered and swapped with CSS, so the markup never depends on the theme.
 */
export function ProjectConsole({ projects, labels, children }: ProjectConsoleProps) {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const selected =
    projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  const shelfName = (project: ProjectView) =>
    project.comingSoon ? `${project.name}, ${labels.soon}` : project.name;
  const accessibleName = (project: ProjectView) =>
    project.comingSoon
      ? `${project.name}, ${labels.comingSoon.toLowerCase()}`
      : project.name;

  return (
    <>
      <section className="grid items-center gap-12 pb-12 pt-8 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-14">
        <div>{children}</div>

        <div className="console-stage" style={colorVars(selected)}>
          {/* Classic: retro grey console with a cartridge slot on top. */}
          <div className="console-classic modern:hidden">
            <div className="cc-slot" aria-hidden="true" />
            <div key={selected.slug} className="cc-inserted" aria-hidden="true" />
            <div className="cc-body">
              <div className="cc-bezel">
                <div key={selected.slug} className="cc-screen">
                  <p className="cc-kind">{selected.kind}</p>
                  <p className="cc-name">{selected.name}</p>
                  <p className="cc-desc">{selected.summary}</p>
                </div>
              </div>
              <svg className="cc-dpad" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M36 4h28v32h32v28H64v32H36V64H4V36h32z" />
              </svg>
              <span className="cc-btn cc-btn-a" aria-hidden="true" />
              <span className="cc-btn cc-btn-b" aria-hidden="true" />
              <span className="cc-sticker cc-sticker-ts" aria-hidden="true">
                TS
              </span>
              <span className="cc-sticker cc-sticker-uy" aria-hidden="true">
                UY
              </span>
              <span className="cc-sticker cc-sticker-code" aria-hidden="true">
                {"</>"}
              </span>
            </div>
          </div>

          {/* Modern: borderless black screen above a slim console box. */}
          <div className="console-modern hidden modern:block">
            <div className="mc-screen">
              <div className="mc-topbar" aria-hidden="true">
                <span>{labels.library}</span>
                <span>bryan@uy</span>
              </div>
              <div key={selected.slug} className="mc-content">
                <span className="mc-bar" aria-hidden="true" />
                <p className="mc-kind">{selected.kind}</p>
                <p className="mc-name">{selected.name}</p>
                <p className="mc-desc">{selected.summary}</p>
              </div>
            </div>
            <div className="mc-stand" aria-hidden="true" />
            <div className="mc-box" aria-hidden="true">
              <span className="mc-led" />
              <svg className="mc-power" viewBox="0 0 24 24">
                <path d="M12 3v8M7 6a7 7 0 1 0 10 0" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={labels.shelfLabel} className="pt-6">
        <div className="flex flex-col gap-6 rounded-[20px] bg-panel px-5 pb-7 pt-4 sm:px-8 lg:flex-row lg:flex-wrap lg:items-end">
          <ul className="shelf">
            {projects.map((project) => {
              const pressed = project.slug === selected.slug;
              return (
                <li key={project.slug} className="shrink-0">
                  {/* Classic cartridge. */}
                  <button
                    type="button"
                    className="cart modern:hidden"
                    aria-pressed={pressed}
                    aria-label={accessibleName(project)}
                    onClick={() => setSelectedSlug(project.slug)}
                    style={colorVars(project)}
                    data-coming-soon={project.comingSoon || undefined}
                  >
                    <span className="cart-label">
                      <ProjectIcon
                        name={project.icon}
                        strokeWidth={2.5}
                        className="size-[34px]"
                      />
                      <span className="cart-name">{shelfName(project)}</span>
                    </span>
                  </button>
                  {/* Modern digital cover. */}
                  <button
                    type="button"
                    className="tile hidden modern:block"
                    aria-pressed={pressed}
                    aria-label={accessibleName(project)}
                    onClick={() => setSelectedSlug(project.slug)}
                    style={colorVars(project)}
                  >
                    <ProjectIcon name={project.icon} className="tile-art" />
                    <span className="tile-name">{shelfName(project)}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex min-w-[220px] flex-1 flex-col items-start gap-3">
            <p aria-live="polite" className="text-[15px] text-muted">
              <span className="modern:hidden">{labels.classicNow}</span>
              <span className="hidden modern:inline">{labels.modernNow}</span>{" "}
              <strong className="text-foreground">{selected.name}</strong>
            </p>
            <ProjectLinks
              links={selected.links}
              opensInNewTab={labels.opensInNewTab}
            />
          </div>
        </div>
      </section>
    </>
  );
}

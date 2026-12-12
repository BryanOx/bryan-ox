"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { ProjectLinkView, ProjectView } from "@/lib/projects";
import { ArrowUpRightIcon } from "../icons";
import { ProjectIcon } from "../project-icon";

export interface ConsoleLabels {
  shelfLabel: string;
  library: string;
  soon: string;
  linksLabel: string;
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

interface ScreenLinksProps {
  links: ProjectLinkView[];
  /** Class prefix of the theme variant: `cc` (classic) or `mc` (modern). */
  variant: "cc" | "mc";
  labels: ConsoleLabels;
}

/** The selected project's links, rendered as buttons on the console screen. */
function ScreenLinks({ links, variant, labels }: ScreenLinksProps) {
  return (
    <ul className={`${variant}-links`} aria-label={labels.linksLabel}>
      {links.map((link) => {
        const className = `${variant}-link${link.primary ? ` ${variant}-link-primary` : ""}`;
        return (
          <li key={link.href}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {link.label}
                <ArrowUpRightIcon className={`${variant}-link-icon`} />
                <span className="sr-only"> ({labels.opensInNewTab})</span>
              </a>
            ) : (
              <Link href={link.href} className={className}>
                {link.label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The home hero: copy on the left, a game console on the right and a shelf of
 * projects below. Picking a cartridge (classic theme) or a cover (modern
 * theme) "loads" that project on the console screen, links included, without
 * navigating. Both theme variants are rendered and swapped with CSS, so the
 * markup never depends on the theme.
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
      <section className="grid items-center gap-12 pb-10 pt-8 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-14">
        <div>{children}</div>

        <div className="console-frame">
          <div className="console-stage" style={colorVars(selected)}>
            {/* Classic: retro grey console with a cartridge slot on top. */}
            <div className="console-classic modern:hidden">
              <div className="cc-slot" aria-hidden="true" />
              <div key={selected.slug} className="cc-inserted" aria-hidden="true" />
              <div className="cc-body">
                <div className="cc-bezel" aria-live="polite">
                  <div key={selected.slug} className="cc-screen">
                    <p className="cc-kind">{selected.kind}</p>
                    <h2 className="cc-name">{selected.name}</h2>
                    <p className="cc-desc">{selected.summary}</p>
                    <ScreenLinks links={selected.links} variant="cc" labels={labels} />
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
              </div>
            </div>

            {/* Modern: borderless black screen above a slim console box. */}
            <div className="console-modern hidden modern:block">
              <div className="mc-screen" aria-live="polite">
                <div className="mc-topbar" aria-hidden="true">
                  <span>{labels.library}</span>
                  <span>bryan@uy</span>
                </div>
                <div key={selected.slug} className="mc-content">
                  <span className="mc-bar" aria-hidden="true" />
                  <p className="mc-kind">{selected.kind}</p>
                  <h2 className="mc-name">{selected.name}</h2>
                  <p className="mc-desc">{selected.summary}</p>
                  <ScreenLinks links={selected.links} variant="mc" labels={labels} />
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
        </div>
      </section>

      <section
        aria-label={labels.shelfLabel}
        className="rounded-[20px] bg-panel px-5 pb-4 sm:px-8"
      >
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
      </section>
    </>
  );
}

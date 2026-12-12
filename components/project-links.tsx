import Link from "next/link";
import type { ProjectLinkView } from "@/lib/projects";
import { ArrowUpRightIcon } from "./icons";

const base =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg px-5 text-[15px] font-semibold";
const solid = `${base} bg-solid text-on-solid hover:opacity-90`;
const ghost = `${base} border-2 border-foreground text-foreground hover:bg-foreground/10`;

interface ProjectLinksProps {
  links: ProjectLinkView[];
  opensInNewTab: string;
}

/** A project's links as buttons: the primary one solid, the rest outlined. */
export function ProjectLinks({ links, opensInNewTab }: ProjectLinksProps) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {links.map((link) =>
        link.external ? (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={link.primary ? solid : ghost}
          >
            {link.label}
            <ArrowUpRightIcon className="size-3.5" />
            <span className="sr-only"> ({opensInNewTab})</span>
          </a>
        ) : (
          <Link
            key={link.href}
            href={link.href}
            className={link.primary ? solid : ghost}
          >
            {link.label}
          </Link>
        ),
      )}
    </div>
  );
}

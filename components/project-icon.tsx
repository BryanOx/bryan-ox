import type { SVGProps } from "react";
import type { ProjectIcon as ProjectIconName } from "@/lib/projects";

const paths: Record<ProjectIconName, React.ReactNode> = {
  cocktail: <path d="M5 5h22L16 17zM16 17v10M10 27h12" />,
  calendar: (
    <>
      <rect x="4" y="7" width="24" height="21" rx="3" />
      <path d="M4 13h24M11 4v6M21 4v6" />
    </>
  ),
  cube: <path d="M16 3l12 7v12l-12 7-12-7V10zM4 10l12 7 12-7M16 17v12" />,
  leaf: (
    <path d="M16 29V14M16 14C16 7 21 4 27 4c0 7-4 10-11 10zM16 19c0-5-4-8-11-8 0 6 4 8 11 8z" />
  ),
  cards: (
    <>
      <rect x="4" y="6" width="14" height="20" rx="2" />
      <path d="M14 6l12 3-4 19-6-1.5" />
    </>
  ),
};

interface ProjectIconProps extends SVGProps<SVGSVGElement> {
  name: ProjectIconName;
}

/** Line pictogram drawn on a project's cartridge label or digital cover. */
export function ProjectIcon({ name, strokeWidth = 2, ...props }: ProjectIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

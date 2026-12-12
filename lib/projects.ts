import type { Locale } from "./i18n/config";

export type LocalizedText = Record<Locale, string>;

/** Link kinds map to localized labels in the dictionary (`projects.links`). */
export type ProjectLinkKind =
  | "googlePlay"
  | "website"
  | "visit"
  | "store"
  | "privacy";

export interface ProjectLink {
  kind: ProjectLinkKind;
  /** Absolute URL, or a locale-less internal path such as `/cgo/privacy`. */
  href: string;
  primary?: boolean;
}

/** Pictograms drawn on cartridges and covers (see `components/project-icon`). */
export type ProjectIcon = "cocktail" | "calendar" | "cube" | "leaf" | "cards";

export interface Project {
  slug: string;
  name: string;
  /** `client` marks work built for a client rather than an own product. */
  type: "product" | "client";
  status: "live" | "comingSoon";
  /** Short category shown above the name, e.g. "Android app". */
  kind: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  links: ProjectLink[];
  /** Accent color of the cartridge label / digital cover. */
  color: string;
  /** Text color with at least 4.5:1 contrast on `color`. */
  ink: string;
  icon: ProjectIcon;
}

export const projects: Project[] = [
  {
    slug: "previapp",
    name: "PreviApp",
    type: "product",
    status: "live",
    kind: { es: "App Android", en: "Android app" },
    summary: {
      es: "Recetas de cócteles por nombre o por los ingredientes que tenés a mano, con tus favoritas guardadas.",
      en: "Cocktail recipes by name or by the ingredients you already have, with your favorites saved.",
    },
    tags: ["Android", "React Native"],
    links: [
      {
        kind: "googlePlay",
        href: "https://play.google.com/store/apps/details?id=com.bryanox.previapp",
        primary: true,
      },
      { kind: "website", href: "https://previapp-web-eight.vercel.app" },
    ],
    color: "#FF5A1F",
    ink: "#16161A",
    icon: "cocktail",
  },
  {
    slug: "scheduler-uy",
    name: "Scheduler UY",
    type: "product",
    status: "live",
    kind: { es: "Web app", en: "Web app" },
    summary: {
      es: "Agenda online para barberías, peluquerías y profesionales en Uruguay. Tus clientes reservan por enlace, sin apps ni registro.",
      en: "Online booking for barbershops, hair salons and professionals in Uruguay. Clients book through a link, with no app or sign-up.",
    },
    tags: ["Web", "Next.js"],
    links: [
      { kind: "visit", href: "https://scheduler-uy.vercel.app", primary: true },
    ],
    color: "#FFD400",
    ink: "#16161A",
    icon: "calendar",
  },
  {
    slug: "printcost-3d",
    name: "PrintCost 3D",
    type: "product",
    status: "live",
    kind: { es: "Herramienta web", en: "Web tool" },
    summary: {
      es: "Costos de impresión 3D FDM: material, electricidad, desgaste y mano de obra, en pesos uruguayos.",
      en: "FDM 3D printing costs: material, electricity, wear and labor, in Uruguayan pesos.",
    },
    tags: ["Web", "3D printing"],
    links: [
      { kind: "visit", href: "https://printcost3d-puce.vercel.app", primary: true },
    ],
    color: "#2E5BFF",
    ink: "#FFFFFF",
    icon: "cube",
  },
  {
    slug: "kh-growshop",
    name: "KH Growshop",
    type: "client",
    status: "live",
    kind: { es: "Trabajo para cliente", en: "Client work" },
    summary: {
      es: "Tienda online para un cliente real. Front y back, de punta a punta.",
      en: "An online store for a real client. Front end and back end, end to end.",
    },
    tags: ["E-commerce", "Frontend", "Backend"],
    links: [
      { kind: "store", href: "https://www.kushazegrowshop.com", primary: true },
    ],
    color: "#3DDC97",
    ink: "#16161A",
    icon: "leaf",
  },
  {
    slug: "cgo",
    name: "CGO",
    type: "product",
    status: "comingSoon",
    kind: { es: "Juego móvil, próximamente", en: "Mobile game, coming soon" },
    summary: {
      es: "Classic Games Online: los juegos de cartas de siempre, en el celular. Hecho en Godot.",
      en: "Classic Games Online: the classic card games, on your phone. Built with Godot.",
    },
    tags: ["Godot", "Mobile", "Game"],
    links: [{ kind: "privacy", href: "/cgo/privacy" }],
    color: "#B79CFF",
    ink: "#16161A",
    icon: "cards",
  },
];

/** Resolves a project link to a URL usable from the given locale. */
export function resolveProjectHref(link: ProjectLink, locale: Locale) {
  return link.href.startsWith("/") ? `/${locale}${link.href}` : link.href;
}

/** A project link ready to render: localized label and resolved URL. */
export interface ProjectLinkView {
  href: string;
  label: string;
  primary: boolean;
  /** External links open in a new tab; internal ones use client navigation. */
  external: boolean;
}

/** Serializable, localized project data for (client) components. */
export interface ProjectView {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  tags: string[];
  color: string;
  ink: string;
  icon: ProjectIcon;
  clientWork: boolean;
  comingSoon: boolean;
  links: ProjectLinkView[];
}

export function toProjectView(
  project: Project,
  locale: Locale,
  linkLabels: Record<ProjectLinkKind, string>,
): ProjectView {
  return {
    slug: project.slug,
    name: project.name,
    kind: project.kind[locale],
    summary: project.summary[locale],
    tags: project.tags,
    color: project.color,
    ink: project.ink,
    icon: project.icon,
    clientWork: project.type === "client",
    comingSoon: project.status === "comingSoon",
    links: project.links.map((link) => {
      const href = resolveProjectHref(link, locale);
      return {
        href,
        label: linkLabels[link.kind],
        primary: link.primary ?? false,
        external: !href.startsWith("/"),
      };
    }),
  };
}

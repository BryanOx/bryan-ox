import type { Locale } from "./i18n/config";

export type LocalizedText = Record<Locale, string>;

/** Link kinds map to localized labels in the dictionary (`projects.links`). */
export type ProjectLinkKind = "googlePlay" | "website" | "visit" | "privacy";

export interface ProjectLink {
  kind: ProjectLinkKind;
  /** Absolute URL, or a locale-less internal path such as `/cgo/privacy`. */
  href: string;
  primary?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  /** `client` marks work built for a client rather than an own product. */
  type: "product" | "client";
  status: "live" | "comingSoon";
  summary: LocalizedText;
  tags: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    slug: "previapp",
    name: "PreviApp",
    type: "product",
    status: "live",
    summary: {
      es: "App mobile para planificar fiestas y juntadas con amigos. Está publicada en Google Play y tiene un sitio web de presentación.",
      en: "A mobile app for planning parties and get-togethers with friends. It is published on Google Play and has a companion landing website.",
    },
    tags: ["Mobile", "Android"],
    links: [
      {
        kind: "googlePlay",
        href: "https://play.google.com/store/apps/details?id=com.bryanox.previapp",
        primary: true,
      },
      { kind: "website", href: "https://previapp-web-eight.vercel.app" },
    ],
  },
  {
    slug: "scheduler-uy",
    name: "Scheduler UY",
    type: "product",
    status: "live",
    summary: {
      es: "Aplicación web de agenda y reservas de turnos, pensada para Uruguay.",
      en: "A web app for scheduling and booking appointments, built for Uruguay.",
    },
    tags: ["Web"],
    links: [
      { kind: "visit", href: "https://scheduler-uy.vercel.app", primary: true },
    ],
  },
  {
    slug: "printcost-3d",
    name: "PrintCost 3D",
    type: "product",
    status: "live",
    summary: {
      es: "Calculadora web para estimar el costo de una impresión 3D antes de imprimirla.",
      en: "A web calculator to estimate how much a 3D print costs before printing it.",
    },
    tags: ["Web", "3D printing"],
    links: [
      { kind: "visit", href: "https://printcost3d-puce.vercel.app", primary: true },
    ],
  },
  {
    slug: "kh-growshop",
    name: "KH Growshop",
    type: "client",
    status: "live",
    summary: {
      es: "Tienda online desarrollada para un cliente. Construí tanto el frontend como el backend del e-commerce.",
      en: "An online store built for a client. I developed both the frontend and the backend of the e-commerce site.",
    },
    tags: ["E-commerce", "Frontend", "Backend"],
    links: [{ kind: "visit", href: "https://khgrowshop.com", primary: true }],
  },
  {
    slug: "cgo",
    name: "CGO · Classic Games Online",
    type: "product",
    status: "comingSoon",
    summary: {
      es: "Juego mobile de juegos clásicos, desarrollado con Godot. Todavía no está publicado.",
      en: "A mobile game of classic games, built with Godot. Not released yet.",
    },
    tags: ["Godot", "Mobile", "Game"],
    links: [{ kind: "privacy", href: "/cgo/privacy" }],
  },
];

/** Resolves a project link to a URL usable from the given locale. */
export function resolveProjectHref(link: ProjectLink, locale: Locale) {
  return link.href.startsWith("/") ? `/${locale}${link.href}` : link.href;
}

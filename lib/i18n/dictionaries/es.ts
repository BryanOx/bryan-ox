import type { Dictionary } from "../types";

export const es = {
  meta: {
    title: "Bryan Oxley · Desarrollador fullstack",
    description:
      "Portafolio de Bryan Oxley, desarrollador fullstack en Uruguay. TypeScript de punta a punta: Node.js, React, Next.js y React Native, con una base sólida en Python.",
  },
  skipToContent: "Saltar al contenido",
  nav: {
    label: "Navegación principal",
    home: "Inicio",
    projects: "Proyectos",
  },
  languageSwitcher: {
    label: "Idioma",
  },
  hero: {
    eyebrow: "Desarrollador fullstack · Uruguay",
    greeting: "Hola, soy Bryan Oxley.",
    title: "Construyo productos web y mobile, de la idea a producción.",
    intro:
      "Trabajo con TypeScript en todo el stack — Node.js, React, Next.js y React Native — y tengo una base sólida en Python. Me gusta el código claro, las interfaces cuidadas y entregar cosas que la gente realmente usa.",
    primaryCta: "Ver proyectos",
    secondaryCta: "GitHub",
  },
  about: {
    heading: "Sobre mí",
    paragraphs: [
      "Soy desarrollador fullstack en Uruguay. Empecé con Python y hoy trabajo principalmente con TypeScript, tanto en el backend con Node.js como en el frontend con React y Next.js, y en mobile con React Native.",
      "Me involucro en todo el ciclo: diseño de la solución, modelo de datos, APIs, interfaz y despliegue. Además de proyectos propios, desarrollo para clientes, como tiendas online construidas de punta a punta.",
    ],
  },
  stack: {
    heading: "Stack",
    intro: "Las herramientas con las que trabajo a diario.",
    groups: [
      { title: "Lenguajes", items: ["TypeScript", "JavaScript", "Python"] },
      { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      { title: "Mobile", items: ["React Native"] },
      { title: "Backend", items: ["Node.js", "Django", "APIs REST"] },
      { title: "Herramientas", items: ["Git", "Vercel", "Godot"] },
    ],
  },
  projects: {
    heading: "Proyectos",
    intro:
      "Productos propios y trabajo para clientes. Algunos ya están en producción y otros están en camino.",
    clientWork: "Trabajo para cliente",
    comingSoon: "Próximamente",
    tagsLabel: "Etiquetas",
    opensInNewTab: "se abre en una pestaña nueva",
    links: {
      googlePlay: "Google Play",
      website: "Sitio web",
      visit: "Visitar",
      privacy: "Política de privacidad",
    },
  },
  footer: {
    builtWith: "Hecho con Next.js y Tailwind CSS.",
    github: "GitHub",
  },
  notFound: {
    title: "Página no encontrada",
    description: "La página que buscas no existe o fue movida.",
    backHome: "Volver al inicio",
  },
} satisfies Dictionary;

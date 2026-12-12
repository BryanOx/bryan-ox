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
    contact: "Contacto",
  },
  languageSwitcher: {
    label: "Idioma",
  },
  theme: {
    classic: "Modo clásico",
    modern: "Modo nuevo",
    classicJoke: "Modo claro: ideal si soplabas los cartuchos para que anden.",
    modernJoke: "Modo oscuro: para los que nunca soplaron un cartucho.",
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
      website: "Versión web",
      visit: "Visitar",
      store: "Visitar la tienda",
      privacy: "Política de privacidad",
    },
  },
  contact: {
    heading: "Contacto",
    intro:
      "¿Tienes un proyecto, una propuesta o una pregunta? Escríbeme y te respondo a la brevedad.",
    fields: {
      name: { label: "Nombre", placeholder: "Tu nombre" },
      email: { label: "Email", placeholder: "tu@email.com" },
      message: { label: "Mensaje", placeholder: "Cuéntame en qué puedo ayudarte" },
    },
    fieldErrors: {
      required: "Este campo es obligatorio.",
      tooShort: "Debe tener al menos {min} caracteres.",
      tooLong: "Debe tener como máximo {max} caracteres.",
      invalid: "Ingresa un email válido.",
    },
    errors: {
      unavailable:
        "El formulario no está disponible en este momento. Puedes escribirme por GitHub.",
      sendFailed: "No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.",
    },
    submit: "Enviar mensaje",
    submitting: "Enviando…",
    success: {
      title: "¡Mensaje enviado!",
      description: "Gracias por escribir. Te responderé lo antes posible.",
    },
  },
  cgoPrivacy: {
    title: "Política de privacidad de CGO",
    description:
      "Política de privacidad de Classic Games Online (CGO): qué información maneja la app, por qué y qué opciones tienes.",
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

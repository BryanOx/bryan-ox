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
    contact: "Contacto",
    backHome: "Volver al inicio",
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
    title: "Software de punta a punta, desde Uruguay.",
    role: "Desarrollador fullstack.",
    stackLabel: "Stack",
    contactCta: "Escribime",
    githubCta: "GitHub",
  },
  console: {
    shelfLabel: "Proyectos",
    library: "Biblioteca",
    soon: "pronto",
    linksLabel: "Enlaces",
  },
  projects: {
    comingSoon: "Próximamente",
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
      "¿Tienes un proyecto o una pregunta? Escríbeme.",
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

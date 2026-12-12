import type { Dictionary } from "../types";

export const en = {
  meta: {
    title: "Bryan Oxley · Fullstack developer",
    description:
      "Portfolio of Bryan Oxley, a fullstack developer from Uruguay. TypeScript across the stack: Node.js, React, Next.js and React Native, with a strong Python background.",
  },
  skipToContent: "Skip to content",
  nav: {
    label: "Main navigation",
    home: "Home",
    projects: "Projects",
    contact: "Contact",
  },
  languageSwitcher: {
    label: "Language",
  },
  theme: {
    classic: "Classic mode",
    modern: "New mode",
    classicJoke:
      "Light mode: perfect if you used to blow on cartridges to make them work.",
    modernJoke: "Dark mode: for people who never blew on a cartridge.",
  },
  hero: {
    eyebrow: "Fullstack developer · Uruguay",
    greeting: "Hi, I'm Bryan Oxley.",
    title: "I build web and mobile products, from idea to production.",
    intro:
      "I work with TypeScript across the whole stack — Node.js, React, Next.js and React Native — backed by a strong Python foundation. I care about clear code, polished interfaces, and shipping things people actually use.",
    primaryCta: "See projects",
    secondaryCta: "GitHub",
  },
  about: {
    heading: "About me",
    paragraphs: [
      "I'm a fullstack developer based in Uruguay. I started out with Python and today I mostly work with TypeScript: Node.js on the backend, React and Next.js on the frontend, and React Native for mobile.",
      "I get involved in the whole cycle: solution design, data modeling, APIs, UI and deployment. Besides my own products, I build for clients, such as online stores developed end to end.",
    ],
  },
  stack: {
    heading: "Stack",
    intro: "The tools I work with every day.",
    groups: [
      { title: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
      { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
      { title: "Mobile", items: ["React Native"] },
      { title: "Backend", items: ["Node.js", "Django", "REST APIs"] },
      { title: "Tooling", items: ["Git", "Vercel", "Godot"] },
    ],
  },
  projects: {
    heading: "Projects",
    intro:
      "Own products and client work. Some are already in production, others are on their way.",
    clientWork: "Client work",
    comingSoon: "Coming soon",
    tagsLabel: "Tags",
    opensInNewTab: "opens in a new tab",
    links: {
      googlePlay: "Google Play",
      website: "Web version",
      visit: "Visit",
      store: "Visit the store",
      privacy: "Privacy policy",
    },
  },
  contact: {
    heading: "Contact",
    intro:
      "Have a project, an offer or a question? Send me a message and I will get back to you soon.",
    fields: {
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "you@email.com" },
      message: { label: "Message", placeholder: "Tell me how I can help" },
    },
    fieldErrors: {
      required: "This field is required.",
      tooShort: "Must be at least {min} characters.",
      tooLong: "Must be at most {max} characters.",
      invalid: "Enter a valid email address.",
    },
    errors: {
      unavailable:
        "The contact form is unavailable right now. You can reach me on GitHub.",
      sendFailed: "The message could not be sent. Please try again in a few minutes.",
    },
    submit: "Send message",
    submitting: "Sending…",
    success: {
      title: "Message sent!",
      description: "Thanks for reaching out. I will reply as soon as I can.",
    },
  },
  cgoPrivacy: {
    title: "CGO privacy policy",
    description:
      "Privacy policy for Classic Games Online (CGO): what information the app handles, why, and the choices you have.",
  },
  footer: {
    builtWith: "Built with Next.js and Tailwind CSS.",
    github: "GitHub",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for does not exist or was moved.",
    backHome: "Back to home",
  },
} satisfies Dictionary;

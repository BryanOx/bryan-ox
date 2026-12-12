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
    contact: "Contact",
    backHome: "Back to home",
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
    title: "End-to-end software, from Uruguay.",
    role: "Fullstack developer.",
    stackLabel: "Stack",
    contactCta: "Get in touch",
    githubCta: "GitHub",
  },
  console: {
    shelfLabel: "Projects",
    library: "Library",
    soon: "soon",
    linksLabel: "Links",
  },
  projects: {
    comingSoon: "Coming soon",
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
      "Have a project or a question? Drop me a line.",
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

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    label: string;
    home: string;
    projects: string;
    contact: string;
  };
  languageSwitcher: {
    label: string;
  };
  theme: {
    /** Name of the light theme, shown on the switch while it is active. */
    classic: string;
    /** Name of the dark theme; also the switch's accessible name. */
    modern: string;
    classicJoke: string;
    modernJoke: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    title: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
  };
  stack: {
    heading: string;
    intro: string;
    groups: { title: string; items: string[] }[];
  };
  projects: {
    heading: string;
    intro: string;
    clientWork: string;
    comingSoon: string;
    tagsLabel: string;
    opensInNewTab: string;
    links: {
      googlePlay: string;
      website: string;
      visit: string;
      store: string;
      privacy: string;
    };
  };
  contact: {
    heading: string;
    intro: string;
    fields: Record<
      "name" | "email" | "message",
      { label: string; placeholder: string }
    >;
    fieldErrors: Record<"required" | "tooShort" | "tooLong" | "invalid", string>;
    errors: { unavailable: string; sendFailed: string };
    submit: string;
    submitting: string;
    success: { title: string; description: string };
  };
  cgoPrivacy: {
    title: string;
    description: string;
  };
  footer: {
    builtWith: string;
    github: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
}

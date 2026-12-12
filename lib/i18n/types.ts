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
    title: string;
    role: string;
    stackLabel: string;
    contactCta: string;
    githubCta: string;
  };
  console: {
    /** Accessible name of the cartridge / cover list. */
    shelfLabel: string;
    /** "Now playing" label in the classic theme. */
    classicNow: string;
    /** "Now playing" label in the modern theme. */
    modernNow: string;
    /** Header of the modern console's screen. */
    library: string;
    /** Short suffix on the cover of an unreleased project. */
    soon: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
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

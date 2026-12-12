export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    label: string;
    home: string;
  };
  languageSwitcher: {
    label: string;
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

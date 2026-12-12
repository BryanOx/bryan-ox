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
      privacy: string;
    };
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

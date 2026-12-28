export type Locale = "en" | "fr";

/** The four portraits, ordered from the lightest exposure to the darkest. */
export const PORTRAITS = ["shirt", "sweater", "tee", "suit"] as const;
export type Portrait = (typeof PORTRAITS)[number];

export interface Link {
  label: string;
  href: string;
}

export interface Shot {
  /** File name in /public/work, without width or extension. */
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  links: Link[];
  shots: [Shot, ...Shot[]];
  story: { title: string; body: string[] }[];
}

export interface SmallProject {
  title: string;
  kind: string;
  stack: string;
  href?: string;
}

export interface Role {
  title: string;
  place: string;
  start: string;
  end: string;
  /** Short marker shown large beside the entry. */
  mark: string;
  points: string[];
}

export interface Certificate {
  /** File name in /public/certificates; absent when there is no scan. */
  image?: string;
  title: string;
  issuer: string;
  date?: string;
}

export interface Dictionary {
  locale: Locale;
  meta: { title: string; description: string };
  nav: {
    label: string;
    skip: string;
    menu: string;
    close: string;
    items: Link[];
    cv: string;
    switchTo: string;
    switchLabel: string;
    home: string;
  };
  intro: { skip: string };
  hero: {
    role: string;
    groupLabel: string;
    verbs: { verb: string; line: string; portraitAlt: string }[];
    work: string;
    cv: string;
  };
  statement: string;
  about: {
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    photoAlt: string;
    cvEn: string;
    cvFr: string;
  };
  skills: {
    title: string;
    intro: string;
    hint: string;
    /** Same hint for touch screens. */
    touchHint: string;
    all: string;
    /** Written next to the arrow that points at the filters. */
    filterHint: string;
    groupsLabel: string;

    pit: string;
    list: string;
    shake: string;
    groups: { name: string; items: string[] }[];
  };
  work: {
    title: string;
    intro: string;
    open: string;
    moreTitle: string;
    all: string;
    /** Closing panel of the project strip. */
    studio: { title: string; text: string; link: Link };
  };
  projects: Project[];
  more: SmallProject[];
  experience: {
    title: string;
    workTitle: string;
    educationTitle: string;
    roles: Role[];
    education: Role[];
  };
  certificates: {
    title: string;
    award: string;
    awardPlace: string;
    open: string;
    alt: string;
    items: Certificate[];
  };
  contact: {
    title: string;
    text: string;
    frames: { label: string; value: string; action: string; href: string; portrait: Portrait }[];
    elsewhere: string;
    links: Link[];
    top: string;
  };
  casePage: {
    back: string;
    role: string;
    year: string;
    stack: string;
    links: string;
    gallery: string;
    next: string;
  };
  lightbox: { close: string; previous: string; next: string; label: string };
  external: string;
}

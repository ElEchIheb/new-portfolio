import type { Metadata } from "next";
import { dictionaries, homePath, PROFILE, SITE_URL, workPath, type Dictionary, type Project } from "@/content";

const absolute = (path: string) => new URL(path, SITE_URL).href;

const shared = (dict: Dictionary, title: string, description: string, path: string, languages: Record<string, string>): Metadata => ({
  title,
  description,
  alternates: { canonical: path, languages },
  openGraph: {
    type: "website",
    siteName: PROFILE.name,
    title,
    description,
    url: path,
    locale: dict.locale === "en" ? "en_US" : "fr_FR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: dict.meta.title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
});

export const homeMetadata = (dict: Dictionary): Metadata => ({
  metadataBase: new URL(SITE_URL),
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  ...shared(dict, dict.meta.title, dict.meta.description, homePath(dict.locale), {
    en: "/",
    fr: "/fr",
    "x-default": "/",
  }),
});

export const projectMetadata = (dict: Dictionary, project: Project): Metadata =>
  shared(dict, `${project.title} | ${PROFILE.name}`, project.summary, workPath(dict.locale, project.slug), {
    en: workPath("en", project.slug),
    fr: workPath("fr", project.slug),
    "x-default": workPath("en", project.slug),
  });

export function personJsonLd(dict: Dictionary) {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.name,
    givenName: PROFILE.givenName,
    familyName: PROFILE.familyName,
    alternateName: PROFILE.alternateNames,
    jobTitle: dictionaries.en.hero.role.replace(" in Tunisia", ""),
    description: dict.meta.description,
    url: SITE_URL,
    image: absolute("/portrait/suit-1120.webp"),
    email: `mailto:${PROFILE.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Ben Arous", addressCountry: "TN" },
    knowsLanguage: ["ar", "fr", "en"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Higher Institute of Computer Science of Kef" },
    worksFor: { "@type": "Organization", name: "Tunivance", url: PROFILE.tunivance },
    award: "2nd place, ElHack.tn Hackathon",
    knowsAbout: ["Full-stack development", "Applied AI", "NLP", "DevSecOps", "Mobile development"],
    sameAs: [PROFILE.linkedin, PROFILE.github, PROFILE.instagram, PROFILE.facebook],
  };
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absolute(homePath(dict.locale)),
    inLanguage: dict.locale,
    name: dict.meta.title,
    mainEntity: person,
  };
}

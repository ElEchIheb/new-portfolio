import type { Metadata } from "next";
import { dictionaries, homePath, PROFILE, SITE_URL, UPDATED, workPath, type Dictionary, type Project } from "@/content";
import { fullSize, PROFILE_PHOTOS, workImage } from "./images";

const absolute = (path: string) => new URL(path, SITE_URL).href;

const shared = (dict: Dictionary, title: string, description: string, path: string, languages: Record<string, string>): Metadata => ({
  title,
  description,
  alternates: { canonical: path, languages },
  robots: { index: true, follow: true, "max-image-preview": "large" },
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

const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;

const person = (dict: Dictionary) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: PROFILE.name,
  givenName: PROFILE.givenName,
  familyName: PROFILE.familyName,
  alternateName: PROFILE.alternateNames,
  jobTitle: dictionaries.en.hero.role.replace(" in Tunisia", ""),
  description: dict.meta.description,
  url: `${SITE_URL}/`,
  image: PROFILE_PHOTOS.map(absolute),
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ben Arous", addressCountry: "TN" },
  knowsLanguage: ["ar", "fr", "en"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Higher Institute of Computer Science of Kef" },
  worksFor: { "@type": "Organization", name: "Tunivance", url: PROFILE.tunivance },
  award: "2nd place, ElHack.tn Hackathon",
  knowsAbout: ["Full-stack development", "Applied AI", "NLP", "DevSecOps", "Mobile development"],
  sameAs: [PROFILE.linkedin, PROFILE.github, PROFILE.instagram, PROFILE.facebook],
});

/** The site name shown in results comes from the WebSite entry; the person and photos from the ProfilePage. */
export const homeJsonLd = (dict: Dictionary) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: `${SITE_URL}/`,
      name: PROFILE.name,
      alternateName: [...PROFILE.alternateNames, new URL(SITE_URL).host],
      inLanguage: ["en", "fr"],
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      url: absolute(homePath(dict.locale)),
      inLanguage: dict.locale,
      name: dict.meta.title,
      dateModified: `${UPDATED}T00:00:00+01:00`,
      isPartOf: { "@id": SITE_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: absolute(PROFILE_PHOTOS[0]), caption: PROFILE.name },
      mainEntity: person(dict),
    },
  ],
});

export const projectJsonLd = (dict: Dictionary, project: Project) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: absolute(workPath(dict.locale, project.slug)),
  inLanguage: dict.locale,
  name: project.title,
  description: project.summary,
  image: project.shots.map(({ src }) => absolute(fullSize(workImage(src)))),
  isPartOf: { "@type": "WebSite", "@id": SITE_ID, name: PROFILE.name, url: `${SITE_URL}/` },
  author: { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name, url: `${SITE_URL}/` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: PROFILE.name, item: absolute(homePath(dict.locale)) },
      { "@type": "ListItem", position: 2, name: project.title },
    ],
  },
});

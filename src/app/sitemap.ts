import type { MetadataRoute } from "next";
import { dictionaries, homePath, SITE_URL, workPath, type Locale } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const entries = (path: (locale: Locale) => string) =>
    (["en", "fr"] as const).map((locale) => ({
      url: url(path(locale)),
      alternates: { languages: { en: url(path("en")), fr: url(path("fr")) } },
    }));
  return [
    ...entries(homePath),
    ...dictionaries.en.projects.flatMap(({ slug }) => entries((locale) => workPath(locale, slug))),
  ];
}

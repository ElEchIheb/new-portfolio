import type { MetadataRoute } from "next";
import { dictionaries, homePath, PORTRAITS, SITE_URL, UPDATED, workPath, type Locale } from "@/content";
import { alignedPortrait, fullSize, portrait, PROFILE_PHOTOS, workImage } from "@/lib/images";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const entries = (path: (locale: Locale) => string, images: string[]) =>
    (["en", "fr"] as const).map((locale) => ({
      url: url(path(locale)),
      lastModified: UPDATED,
      alternates: { languages: { en: url(path("en")), fr: url(path("fr")) } },
      images: images.map(url),
    }));
  const photos = [...PROFILE_PHOTOS, ...PORTRAITS.map((name) => fullSize(alignedPortrait(name))), fullSize(portrait("sweater"))];
  return [
    ...entries(homePath, photos),
    ...dictionaries.en.projects.flatMap(({ slug, shots }) =>
      entries((locale) => workPath(locale, slug), shots.map(({ src }) => fullSize(workImage(src)))),
    ),
  ];
}

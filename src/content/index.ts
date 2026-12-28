import { en } from "./en";
import { fr } from "./fr";
import type { Dictionary, Locale } from "./types";

export const dictionaries: Record<Locale, Dictionary> = { en, fr };

/** Home path of a language: "/" for English, "/fr" for French. */
export const homePath = (locale: Locale) => (locale === "en" ? "/" : "/fr");

export const workPath = (locale: Locale, slug: string) =>
  locale === "en" ? `/work/${slug}` : `/fr/work/${slug}`;

export * from "./types";
export { PROFILE, SITE_URL, UPDATED } from "./site";

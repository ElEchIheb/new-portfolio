import { dictionaries, PROFILE, SITE_URL, workPath } from "@/content";

export const dynamic = "force-static";

/** Plain-text summary for language models, generated from the same content as the site. */
export function GET() {
  const { meta, projects, more, experience, skills, certificates } = dictionaries.en;
  const lines = [
    `# ${PROFILE.name}`,
    "",
    `> ${meta.description}`,
    "",
    `Contact: ${PROFILE.email}. Profiles: ${PROFILE.linkedin} and ${PROFILE.github}`,
    `CV: ${SITE_URL}${PROFILE.cv.en} (English), ${SITE_URL}${PROFILE.cv.fr} (French)`,
    "",
    "## Projects",
    ...projects.map((p) => `- [${p.title}](${SITE_URL}${workPath("en", p.slug)}): ${p.summary} Built with ${p.stack.join(", ")}.`),
    ...more.map((p) => `- ${p.href ? `[${p.title}](${p.href})` : p.title}: ${p.kind} (${p.stack})`),
    "",
    "## Experience",
    ...experience.roles.map((r) => `- ${r.title}, ${r.place}, ${r.start} to ${r.end}. ${r.points.join(" ")}`),
    "",
    "## Education",
    ...experience.education.map((r) => `- ${r.title}, ${r.place}, ${r.start} to ${r.end}. ${r.points.join(" ")}`.trim()),
    "",
    "## Skills",
    ...skills.groups.map((g) => `- ${g.name}: ${g.items.join(", ")}`),
    "",
    "## Awards and certificates",
    `- ${certificates.award}, ${certificates.awardPlace}`,
    ...certificates.items.map((c) => `- ${c.title}, ${[c.issuer, c.date].filter(Boolean).join(", ")}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

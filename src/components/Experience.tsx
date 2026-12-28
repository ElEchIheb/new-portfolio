"use client";

import { useRef } from "react";
import type { Dictionary, Role } from "@/content/types";
import { useScrollProgress } from "@/lib/scroll";

/** Consecutive entries that share a year sit under a single large year. */
function byYear(roles: Role[]) {
  const groups: { year: string; roles: Role[] }[] = [];
  for (const role of roles) {
    const last = groups.at(-1);
    if (last?.year === role.mark) last.roles.push(role);
    else groups.push({ year: role.mark, roles: [role] });
  }
  return groups;
}

function Timeline({ title, roles }: { title: string; roles: Role[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, "reveal");
  return (
    <div ref={ref} className="timeline">
      <h3 className="timeline-title">{title}</h3>
      {byYear(roles).map((group) => (
        <div key={group.year} className="timeline-group">
          <p className="timeline-year" aria-hidden="true">
            {group.year}
          </p>
          <ul>
            {group.roles.map((role) => (
              <li key={role.title + role.place}>
                <h4>{role.title}</h4>
                <p className="timeline-place">{role.place}</p>
                <p className="timeline-dates">{role.start === role.end ? role.start : `${role.start} – ${role.end}`}</p>
                {role.points.map((point) => (
                  <p key={point}>{point}</p>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Experience({ dict }: { dict: Dictionary["experience"] }) {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">{dict.title}</h2>
      <Timeline title={dict.workTitle} roles={dict.roles} />
      <Timeline title={dict.educationTitle} roles={dict.education} />
    </section>
  );
}

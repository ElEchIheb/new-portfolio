"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type FocusEvent } from "react";
import { workPath, type Dictionary } from "@/content";
import { workImage } from "@/lib/images";
import { useScrollProgress } from "@/lib/scroll";
import { ExternalLink } from "./ExternalLink";
import { Picture } from "./Picture";

/**
 * Featured projects and a last panel that leads to the studio's portfolio. On wide screens
 * the section pins and vertical scroll moves the strip sideways; on small ones the cards
 * stack like a deck. Geometry is pure CSS, this component only supplies progress.
 */
export function Work({ dict }: { dict: Pick<Dictionary, "locale" | "work" | "projects" | "external"> }) {
  const { locale, work, projects, external } = dict;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  useScrollProgress(section, "pin");
  useScrollProgress(deck, "pass");

  // Tabbing to a card that is off to the side scrolls the page until it is centered.
  const reveal = (event: FocusEvent<HTMLAnchorElement>) => {
    const card = event.currentTarget;
    if (!section.current || !track.current || !card.matches(":focus-visible")) return;
    const travel = section.current.offsetHeight - window.innerHeight;
    const distance = track.current.scrollWidth - window.innerWidth;
    if (getComputedStyle(track.current).display !== "flex" || distance <= 0) return;
    const wanted = card.offsetLeft - (window.innerWidth - card.offsetWidth) / 2;
    const progress = Math.min(1, Math.max(0, wanted / distance));
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * travel, behavior: "instant" });
  };

  return (
    <section
      ref={section}
      id="work"
      className="work"
      aria-labelledby="work-title"
      style={{ "--count": projects.length } as CSSProperties}
    >
      <div className="work-view">
        <div ref={track} className="work-track">
          <div className="work-head">
            <h2 id="work-title">{work.title}</h2>
            <p>{work.intro}</p>
          </div>
          <div ref={deck} className="deck">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                className="card"
                style={{ "--i": i } as CSSProperties}
                href={workPath(locale, project.slug)}
                data-cursor={work.open}
                onFocus={reveal}
              >
                <Picture
                  image={workImage(project.shots[0].src)}
                  alt={project.shots[0].alt}
                  sizes="(min-width: 900px) 62vw, 100vw"
                />
                <div className="card-text">
                  <h3>{project.title}</h3>
                  <p className="card-kind">{project.kind}</p>
                  <p className="card-summary">{project.summary}</p>
                </div>
              </Link>
            ))}
            <ExternalLink className="studio" href={work.studio.link.href} hint={external} cursor={work.open} onFocus={reveal}>
              <span className="studio-title">{work.studio.title}</span>
              <span className="studio-text">
                <span>{work.studio.text}</span>
                <span className="studio-link">{work.studio.link.label}</span>
              </span>
            </ExternalLink>
          </div>
        </div>
        <div className="work-progress" aria-hidden="true" />
      </div>
    </section>
  );
}

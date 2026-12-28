"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/types";
import { useMedia } from "@/lib/media";
import { Pit, type PitHandle } from "./Pit";

/** Hand-drawn arrow from the note to the filters above it. */
function Arrow() {
  return (
    <svg viewBox="0 0 90 70" aria-hidden="true">
      <path pathLength={1} d="M86 60C52 66 20 50 16 8" />
      <path pathLength={1} d="M4 24 16 6l15 15" />
    </svg>
  );
}

/**
 * Every skill as a physical piece, filtered by group. Reduced motion, missing scripts
 * and "Read as a list" get the same content as plain lists.
 */
export function Skills({ dict }: { dict: Dictionary["skills"] }) {
  const canPlay = useMedia("(prefers-reduced-motion: no-preference)");
  const isTouch = useMedia("(hover: none)");
  const [asList, setAsList] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [note, setNote] = useState<"waiting" | "shown" | "done">("waiting");
  const pit = useRef<PitHandle>(null);
  const filters = useRef<HTMLDivElement>(null);
  const playing = canPlay && !asList;

  const choose = (next: number | null) => {
    setActive(next);
    setNote("done");
  };

  // On small screens the filters scroll sideways; keep the chosen one in sight.
  useEffect(() => {
    const row = filters.current;
    const button = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !button || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="skills-head">
        <h2 id="skills-title">{dict.title}</h2>
        <p>{dict.intro}</p>
      </div>

      <div className="skills-bar" data-list={asList || undefined}>
        <div ref={filters} className="skills-filters" role="group" aria-label={dict.groupsLabel}>
          <button type="button" aria-pressed={active === null} onClick={() => choose(null)}>
            {dict.all}
          </button>
          {dict.groups.map((group, i) => (
            <button key={group.name} type="button" aria-pressed={i === active} onClick={() => choose(i)}>
              {group.name}
            </button>
          ))}
        </div>
        <button type="button" className="text-button" onClick={() => setAsList(!asList)}>
          {asList ? dict.pit : dict.list}
        </button>
      </div>

      <div className="skills-stage">
        {playing ? (
          <>
            <p className="filter-note" data-state={note}>
              <Arrow />
              <span>{dict.filterHint}</span>
            </p>
            <Pit
              ref={pit}
              groups={dict.groups}
              active={active}
              label={active === null ? dict.title : dict.groups[active].name}
              onSettled={() => setNote((state) => (state === "waiting" ? "shown" : state))}
            />
            <div className="pit-bar">
              <p>{isTouch ? dict.touchHint : dict.hint}</p>
              <button type="button" className="text-button" onClick={() => pit.current?.shake()}>
                {dict.shake}
              </button>
            </div>
          </>
        ) : (
          <div className="skills-list" data-fallback={!asList || undefined}>
            {dict.groups.map((group) => (
              <div key={group.name}>
                <h3>{group.name}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

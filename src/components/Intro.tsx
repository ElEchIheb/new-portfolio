"use client";

import { useEffect } from "react";
import { PROFILE } from "@/content/site";

/** How long the name runs before the shutter opens. The CSS fallback in globals.css waits a little longer. */
const OPEN_AFTER = 2600;

/** Black shutter with the name running across it, opening like an iris onto the hero. */
export function Intro({ skipLabel }: { skipLabel: string }) {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "run") return;

    const open = () => {
      if (root.dataset.intro !== "run") return;
      root.dataset.intro = "open";
      window.dispatchEvent(new Event("intro-open"));
      window.setTimeout(() => {
        delete root.dataset.intro;
        history.scrollRestoration = "auto";
      }, 1300);
    };

    const timer = window.setTimeout(open, OPEN_AFTER);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((name) => window.addEventListener(name, open, { once: true, passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, open));
    };
  }, []);

  return (
    <div className="intro">
      <div className="intro-track" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>{PROFILE.name}</span>
        ))}
      </div>
      <button type="button" className="intro-skip">
        {skipLabel}
      </button>
    </div>
  );
}

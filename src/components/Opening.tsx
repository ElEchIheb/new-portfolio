"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { PORTRAITS, type Dictionary } from "@/content/types";
import { PROFILE } from "@/content/site";
import { alignedPortrait } from "@/lib/images";
import { useScrollProgress } from "@/lib/scroll";
import { Picture } from "./Picture";

const DARKEST = PORTRAITS.length - 1;

/**
 * Hero and statement. Each verb owns one of the four portraits, ordered from the
 * lightest exposure to the darkest. Moving the pointer down the verbs dims the room; on
 * phones and tablets the hero stays pinned for a while and scrolling does it.
 */
export function Opening({ dict }: { dict: Pick<Dictionary, "locale" | "hero" | "statement"> }) {
  const { hero, statement, locale } = dict;
  const [tone, setTone] = useState(0);
  const verbs = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scrollStep = useRef(0);
  const timers = useRef<number[]>([]);
  useScrollProgress(statementRef, "pin");

  // The nav sits outside this component and takes its colors from the same tone.
  useEffect(() => {
    document.documentElement.dataset.tone = String(tone);
    return () => {
      delete document.documentElement.dataset.tone;
    };
  }, [tone]);

  // While the intro shutter opens, the light comes up from the darkest portrait to the lightest.
  useEffect(() => {
    if (document.documentElement.dataset.intro !== "run") return;
    const queue = timers.current;
    const dim = window.setTimeout(() => setTone(DARKEST));
    const raise = () => {
      for (let step = 1; step <= DARKEST; step++) {
        queue.push(window.setTimeout(() => setTone(DARKEST - step), 200 + step * 260));
      }
    };
    window.addEventListener("intro-open", raise, { once: true });
    return () => {
      window.clearTimeout(dim);
      queue.forEach(window.clearTimeout);
      window.removeEventListener("intro-open", raise);
    };
  }, []);

  const choose = useCallback((next: number) => {
    timers.current.forEach(window.clearTimeout);
    setTone(next);
  }, []);

  // CSS decides whether the hero is pinned; without a long track there is nothing to follow.
  const followScroll = useCallback(
    (progress: number, distance: number) => {
      if (distance < 200) return;
      const step = Math.min(DARKEST, Math.floor(progress * PORTRAITS.length));
      if (step === scrollStep.current) return;
      scrollStep.current = step;
      choose(step);
    },
    [choose],
  );
  useScrollProgress(track, "pin", followScroll);

  const followPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || document.documentElement.dataset.intro || !verbs.current) return;
    const { top, height } = verbs.current.getBoundingClientRect();
    const row = Math.floor(((event.clientY - top) / height) * PORTRAITS.length);
    choose(Math.min(DARKEST, Math.max(0, row)));
  };

  const words = statement.split(" ");

  return (
    <div className="opening">
      <div ref={track} className="hero-track">
        <section className="hero" onPointerMove={followPointer} aria-labelledby="name">
          <div className="hero-portrait">
            {PORTRAITS.map((name, i) => (
              <div key={name} className="hero-photo" data-active={i === tone || undefined} aria-hidden={i !== tone}>
                <Picture
                  image={alignedPortrait(name)}
                  alt={hero.verbs[i].portraitAlt}
                  sizes="(min-aspect-ratio: 1/1) 75svh, 82vw"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>

          <div className="hero-text">
            <div className="hero-head">
              <h1 id="name">{PROFILE.name}</h1>
              <p>{hero.role}</p>
            </div>
            <div ref={verbs} className="verbs" role="group" aria-label={hero.groupLabel}>
              {hero.verbs.map(({ verb }, i) => (
                <button
                  key={verb}
                  type="button"
                  aria-pressed={i === tone}
                  aria-describedby={`verb-${i}`}
                  onClick={() => choose(i)}
                  onFocus={() => choose(i)}
                >
                  {verb}
                </button>
              ))}
            </div>
            <div className="hero-foot">
              <div className="hero-lines">
                {hero.verbs.map(({ verb, line }, i) => (
                  <p key={verb} id={`verb-${i}`} data-active={i === tone || undefined}>
                    {line}
                  </p>
                ))}
              </div>
              <div className="hero-actions">
                <a className="button" href="#work">
                  {hero.work}
                </a>
                <a className="button button-quiet" href={PROFILE.cv[locale]} download>
                  {hero.cv}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section ref={statementRef} className="statement">
        <p style={{ "--n": words.length } as CSSProperties}>
          {words.map((word, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </p>
      </section>
    </div>
  );
}

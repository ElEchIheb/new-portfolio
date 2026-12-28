"use client";

import { useEffect, type RefObject } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Writes the scroll progress of an element to its `--p` custom property (0 to 1).
 *
 * - "pin": 0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
 * - "reveal": 0 when its top reaches the middle of the viewport, 1 when its bottom does.
 * - "pass": 0 when its top reaches the viewport top, 1 when its bottom does.
 *
 * `onChange` must be stable (useCallback); it also receives the distance scrolled between 0 and 1.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: "pin" | "reveal" | "pass",
  onChange?: (progress: number, distance: number) => void,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const distance = Math.max(1, mode === "pin" ? height - window.innerHeight : height);
      const start = mode === "reveal" ? window.innerHeight / 2 : 0;
      const progress = clamp((start - top) / distance);
      element.style.setProperty("--p", progress.toFixed(4));
      onChange?.(progress, distance);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, mode, onChange]);
}

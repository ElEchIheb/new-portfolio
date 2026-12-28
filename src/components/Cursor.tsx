"use client";

import { useEffect, useRef } from "react";
import { useMedia } from "@/lib/media";

/** Ring that trails the mouse and names what a click will do on `[data-cursor]` elements. */
export function Cursor() {
  const enabled = useMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current;
    if (!enabled || !ring) return;
    const label = ring.firstElementChild as HTMLElement;
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      position.x += (target.x - position.x) * 0.2;
      position.y += (target.y - position.y) * 0.2;
      ring.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      const settled = Math.abs(target.x - position.x) + Math.abs(target.y - position.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!ring.dataset.on) Object.assign(position, { x: event.clientX, y: event.clientY });
      ring.dataset.on = "true";
      target.x = event.clientX;
      target.y = event.clientY;
      frame ||= requestAnimationFrame(tick);
    };
    const over = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target : null;
      const text = element?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      if (text) label.textContent = text;
      ring.dataset.state = text ? "label" : element?.closest("a, button") ? "link" : "idle";
    };
    const leave = () => delete ring.dataset.on;

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span />
    </div>
  );
}

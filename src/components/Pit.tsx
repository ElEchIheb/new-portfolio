"use client";

import type { Body } from "matter-js";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import type { Dictionary } from "@/content/types";

export interface PitHandle {
  shake: () => void;
}

interface Props {
  ref: Ref<PitHandle>;
  groups: Dictionary["skills"]["groups"];
  /** Index of the only group to keep, or null for all of them. */
  active: number | null;
  label: string;
  /** Called once, when the first pile has landed. */
  onSettled: () => void;
}

interface Piece {
  body: Body;
  node: HTMLElement;
  /** Size of the element, which is styled for a filtered pile. */
  w: number;
  h: number;
  group: number;
  state: "in" | "leaving" | "out";
  scale: number;
}

const STEP = 1000 / 60;
const WALL = 200;
/** Pieces shrink when every group shares the pit. */
const CROWDED = 0.6;
const SETTLE_AFTER = 2600;
const EVERYTHING = 0xffffffff;

/** A list whose items are rigid bodies: they fall in, pile up, and can be thrown or shaken. */
export function Pit({ ref, groups, active, label, onSettled }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const api = useRef<{ filter: (group: number | null) => void; shake: () => void }>(null);
  const wanted = useRef(active);
  const settled = useRef(onSettled);
  useImperativeHandle(ref, () => ({ shake: () => api.current?.shake() }), []);

  useEffect(() => {
    settled.current = onSettled;
  }, [onSettled]);

  useEffect(() => {
    wanted.current = active;
    api.current?.filter(active);
  }, [active]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let disposed = false;
    let cleanUp = () => {};

    const start = async () => {
      const { default: Matter } = await import("matter-js");
      await document.fonts.ready; // piece sizes depend on the font
      if (disposed) return;
      const { Bodies, Body, Composite, Engine, Events, Mouse, MouseConstraint, Sleeping } = Matter;

      const engine = Engine.create({
        gravity: { x: 0, y: 1 },
        enableSleeping: true,
        // Above the defaults (6 and 4): a pile this deep would otherwise squash its lowest pieces.
        positionIterations: 14,
        velocityIterations: 10,
      });
      const { world } = engine;
      let width = element.clientWidth;
      const height = element.clientHeight;
      const fixed = { isStatic: true, friction: 0.4 };
      const tall = height + 6000;
      const floor = Bodies.rectangle(width / 2, height + WALL / 2, 6000, WALL, fixed);
      const left = Bodies.rectangle(-WALL / 2, height - tall / 2, WALL, tall, fixed);
      const right = Bodies.rectangle(width + WALL / 2, height - tall / 2, WALL, tall, fixed);
      Composite.add(world, [floor, left, right]);

      const pieces: Piece[] = Array.from(element.querySelectorAll("li"), (node) => {
        const w = node.offsetWidth;
        const h = node.offsetHeight;
        const body = Bodies.rectangle(0, -500, w, h, {
          chamfer: { radius: h / 2 - 1 },
          restitution: 0.28,
          friction: 0.25,
          frictionAir: 0.012,
          density: 0.0012,
        });
        return { body, node, w, h, group: Number(node.dataset.group), state: "out", scale: 1 };
      });

      const wakeAll = () => pieces.forEach(({ body }) => Sleeping.set(body, false));
      const targetScale = () => (wanted.current === null ? CROWDED : 1);

      /** Puts pieces above the pit in loose rows, so they rain in instead of overlapping. */
      const rain = (entering: Piece[]) => {
        const scale = targetScale();
        let x = 0;
        let y = -60;
        for (const piece of entering.sort(() => Math.random() - 0.5)) {
          const w = piece.w * scale + 24;
          if (x + w > width && x > 0) {
            x = 0;
            y -= piece.h * scale * 1.7;
          }
          Body.scale(piece.body, scale / piece.scale, scale / piece.scale);
          piece.scale = scale;
          Body.setPosition(piece.body, { x: Math.min(x + w / 2 + Math.random() * 12, width - w / 2), y });
          Body.setAngle(piece.body, (Math.random() - 0.5) * 0.7);
          Body.setVelocity(piece.body, { x: 0, y: 4 });
          Body.setAngularVelocity(piece.body, 0);
          piece.body.collisionFilter.mask = EVERYTHING;
          if (piece.state === "out") Composite.add(world, piece.body);
          piece.state = "in";
          x += w;
        }
      };

      const filter = (group: number | null) => {
        const entering: Piece[] = [];
        for (const piece of pieces) {
          const keep = group === null || piece.group === group;
          if (keep && piece.state !== "in") entering.push(piece);
          if (!keep && piece.state === "in") {
            piece.state = "leaving";
            piece.body.collisionFilter.mask = 0; // falls through the floor
          }
        }
        wakeAll();
        rain(entering);
      };

      const kick = (piece: Piece, power: number) => {
        Body.setVelocity(piece.body, { x: (Math.random() - 0.5) * power, y: -power * (0.5 + Math.random() * 0.4) });
        Body.setAngularVelocity(piece.body, (Math.random() - 0.5) * 0.3);
      };
      const shake = () => {
        wakeAll();
        pieces.forEach((piece) => piece.state === "in" && kick(piece, 20));
      };

      const mouse = Mouse.create(element);
      const listeners = mouse as typeof mouse & Record<"mousemove" | "mousedown" | "mouseup" | "mousewheel", EventListener>;
      // Matter would block page scrolling by wheel and by touch over its element.
      element.removeEventListener("wheel", listeners.mousewheel);
      element.removeEventListener("touchmove", listeners.mousemove);
      element.removeEventListener("touchstart", listeners.mousedown);
      element.removeEventListener("touchend", listeners.mouseup);
      const grab = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.18, damping: 0.1 } });
      Events.on(grab, "startdrag", wakeAll);
      Composite.add(world, grab);

      const controller = new AbortController();
      const { signal } = controller;
      // Let go when the button is released outside the pit.
      window.addEventListener("pointerup", () => (mouse.button = -1), { signal });
      // Touch: a tap makes the piece jump and nudges its neighbours.
      element.addEventListener(
        "pointerup",
        (event) => {
          if (event.pointerType !== "touch") return;
          const tapped = pieces.find(({ node }) => node === event.target);
          if (!tapped) return;
          wakeAll();
          kick(tapped, 22);
        },
        { signal },
      );
      // Where the browser shares orientation without a prompt, gravity follows the phone.
      window.addEventListener(
        "deviceorientation",
        ({ gamma }) => {
          if (gamma === null || !matchMedia("(orientation: portrait)").matches) return;
          const x = Math.max(-1, Math.min(1, gamma / 35));
          if (Math.abs(x - engine.gravity.x) > 0.25) {
            engine.gravity.x = x;
            wakeAll();
          }
        },
        { signal },
      );
      window.addEventListener(
        "resize",
        () => {
          if (element.clientWidth === width) return;
          width = element.clientWidth;
          Body.setPosition(right, { x: width + WALL / 2, y: right.position.y });
          wakeAll();
          pieces.forEach(({ body }) => {
            if (body.position.x > width) Body.setPosition(body, { x: width - 60, y: -60 });
          });
        },
        { signal },
      );

      const draw = (piece: Piece) => {
        const { body, node, w, h, scale } = piece;
        const { x, y } = body.position;
        node.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${body.angle}rad) scale(${scale})`;
      };
      const update = (piece: Piece) => {
        const goal = targetScale();
        if (piece.state === "in" && Math.abs(goal - piece.scale) > 0.004) {
          const next = piece.scale + (goal - piece.scale) * 0.12;
          Body.scale(piece.body, next / piece.scale, next / piece.scale);
          piece.scale = next;
          Sleeping.set(piece.body, false);
        }
        if (piece.state === "leaving" && piece.body.position.y > height + 200) {
          Composite.remove(world, piece.body);
          piece.state = "out";
        }
      };

      let frame = 0;
      let last = 0;
      let debt = 0;
      const tick = (now: number) => {
        debt = Math.min(debt + (last ? now - last : STEP), STEP * 3);
        last = now;
        while (debt >= STEP) {
          Engine.update(engine, STEP);
          pieces.forEach(update);
          debt -= STEP;
        }
        pieces.forEach((piece) => piece.state === "out" || piece.body.isSleeping || draw(piece));
        frame = requestAnimationFrame(tick);
      };

      let settleTimer = 0;
      let begun = false;
      const visibility = new IntersectionObserver(
        ([entry]) => {
          cancelAnimationFrame(frame);
          last = 0;
          if (!entry.isIntersecting) return;
          if (!begun) {
            begun = true;
            filter(wanted.current);
            pieces.forEach(draw);
            element.dataset.ready = "true";
            settleTimer = window.setTimeout(() => settled.current(), SETTLE_AFTER);
          }
          frame = requestAnimationFrame(tick);
        },
        { threshold: 0.2 },
      );
      visibility.observe(element);
      api.current = { filter: (group) => begun && filter(group), shake };

      cleanUp = () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(settleTimer);
        visibility.disconnect();
        controller.abort();
        Mouse.clearSourceEvents(mouse);
        Composite.clear(world, false);
        Engine.clear(engine);
        api.current = null;
      };
    };

    // The physics engine is downloaded only when the pit is about to be seen.
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        approach.disconnect();
        start().catch((error: unknown) => {
          element.dataset.failed = "true"; // shows the pieces as a plain wrapped list
          console.error("Skills pit could not start", error);
        });
      },
      { rootMargin: "600px" },
    );
    approach.observe(element);
    return () => {
      disposed = true;
      approach.disconnect();
      cleanUp();
    };
  }, []);

  return (
    <div ref={stage} className="pit">
      <ul aria-label={label}>
        {groups.flatMap((group, g) =>
          group.items.map((item, i) => (
            <li
              key={item}
              data-group={g}
              data-size={i < 2 ? "l" : undefined}
              aria-hidden={(active !== null && active !== g) || undefined}
            >
              {item}
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

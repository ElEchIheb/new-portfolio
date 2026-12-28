"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { Dictionary } from "@/content/types";
import type { ImageSource } from "@/lib/images";
import { Picture } from "./Picture";

export interface GalleryItem {
  image: ImageSource;
  alt: string;
  title?: string;
  detail?: string;
}

interface Props {
  items: GalleryItem[];
  labels: Dictionary["lightbox"];
  className: string;
  sizes: string;
  /** Accessible name of each thumbnail button, followed by the item title or alt text. */
  openLabel: string;
}

/** Thumbnails that open in a full-size viewer. The native dialog handles focus and Escape. */
export function Gallery({ items, labels, className, sizes, openLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const item = items[current];

  const show = (index: number) => {
    setCurrent(index);
    dialog.current?.showModal();
  };
  const step = (by: number) => setCurrent((index) => (index + by + items.length) % items.length);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  const onBackdrop = (event: MouseEvent) => {
    if (event.target === event.currentTarget) dialog.current?.close();
  };

  return (
    <>
      <ul className={className}>
        {items.map((entry, i) => (
          <li key={entry.image.base}>
            <button type="button" onClick={() => show(i)} aria-label={`${openLabel}: ${entry.title ?? entry.alt}`}>
              <Picture image={entry.image} alt="" sizes={sizes} />
            </button>
            {entry.title && <p className="gallery-title">{entry.title}</p>}
            {entry.detail && <p className="gallery-detail">{entry.detail}</p>}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label={labels.label} onKeyDown={onKeyDown} onClick={onBackdrop}>
        <figure>
          <Picture key={item.image.base} image={item.image} alt={item.alt} sizes="92vw" />
          <figcaption aria-live="polite">{item.title ?? item.alt}</figcaption>
        </figure>
        <div className="lightbox-bar">
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)}>
                {labels.previous}
              </button>
              <button type="button" onClick={() => step(1)}>
                {labels.next}
              </button>
            </>
          )}
          <button type="button" onClick={() => dialog.current?.close()}>
            {labels.close}
          </button>
        </div>
      </dialog>
    </>
  );
}

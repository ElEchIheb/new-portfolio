import type { Dictionary } from "@/content/types";
import { alignedPortrait } from "@/lib/images";
import { ExternalLink } from "./ExternalLink";
import { Picture } from "./Picture";

/**
 * The four exposures again, one per way to get in touch. Nothing is selected until the
 * visitor points at a frame: it then opens up while the other three dim and narrow.
 */
export function Contact({ dict, external }: { dict: Dictionary["contact"]; external: string }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-head">
        <h2 id="contact-title">{dict.title}</h2>
        <p>{dict.text}</p>
      </div>
      <ul className="sheet">
        {dict.frames.map((frame) => {
          const content = (
            <>
              <span className="frame-photo">
                <Picture
                  image={alignedPortrait(frame.portrait)}
                  alt=""
                  sizes="(min-width: 900px) 42vw, 70vw"
                />
              </span>
              <span className="frame-text">
                <span className="frame-label">{frame.label}</span>
                <span className="frame-value">{frame.value}</span>
              </span>
            </>
          );
          return (
            <li key={frame.label} data-portrait={frame.portrait}>
              {frame.href.startsWith("https:") ? (
                <ExternalLink className="frame" href={frame.href} hint={external} cursor={frame.action}>
                  {content}
                </ExternalLink>
              ) : (
                <a className="frame" href={frame.href} data-cursor={frame.action}>
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

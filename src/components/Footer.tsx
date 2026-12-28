import type { Dictionary } from "@/content/types";
import { PROFILE } from "@/content/site";
import { ExternalLink } from "./ExternalLink";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {PROFILE.name}
      </p>
      <ul aria-label={dict.contact.elsewhere}>
        {dict.contact.links.map((link) => (
          <li key={link.href}>
            <ExternalLink href={link.href} hint={dict.external}>
              {link.label}
            </ExternalLink>
          </li>
        ))}
        <li>
          <a href={PROFILE.cv.en} download>
            {dict.about.cvEn}
          </a>
        </li>
        <li>
          <a href={PROFILE.cv.fr} download>
            {dict.about.cvFr}
          </a>
        </li>
      </ul>
      <a href="#content">{dict.contact.top}</a>
    </footer>
  );
}

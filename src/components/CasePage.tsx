import Link from "next/link";
import { homePath, workPath, type Dictionary, type Project } from "@/content";
import { workImage } from "@/lib/images";
import { projectJsonLd } from "@/lib/seo";
import { ExternalLink } from "./ExternalLink";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { JsonLd } from "./JsonLd";
import { Nav } from "./Nav";
import { Picture } from "./Picture";

export function CasePage({ dict, project }: { dict: Dictionary; project: Project }) {
  const { locale, projects, casePage: labels } = dict;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const [cover, ...rest] = project.shots;

  return (
    <>
      <JsonLd data={projectJsonLd(dict, project)} />
      <Nav dict={{ locale, nav: dict.nav }} otherHref={workPath(locale === "en" ? "fr" : "en", project.slug)} />
      <main id="content" tabIndex={-1} className="case">
        <header className="case-head">
          <Link className="case-back" href={`${homePath(locale)}#work`}>
            {labels.back}
          </Link>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
        </header>

        <Picture
          className="case-cover"
          image={workImage(cover.src)}
          alt={cover.alt}
          sizes="(min-width: 900px) 90vw, 100vw"
          priority
        />

        <div className="case-body">
          <dl className="case-facts">
            <div>
              <dt>{labels.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>{labels.year}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>{labels.stack}</dt>
              <dd>{project.stack.join(", ")}</dd>
            </div>
            {project.links.length > 0 && (
              <div>
                <dt>{labels.links}</dt>
                {project.links.map((link) => (
                  <dd key={link.href}>
                    <ExternalLink href={link.href} hint={dict.external}>
                      {link.label}
                    </ExternalLink>
                  </dd>
                ))}
              </div>
            )}
          </dl>
          <div className="case-story">
            {project.story.map((part) => (
              <section key={part.title}>
                <h2>{part.title}</h2>
                {part.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </section>
            ))}
          </div>
        </div>

        {rest.length > 0 && (
          <Gallery
            className="case-gallery"
            items={rest.map((shot) => ({ image: workImage(shot.src), alt: shot.alt }))}
            labels={dict.lightbox}
            openLabel={labels.gallery}
            sizes="(min-width: 900px) 45vw, 100vw"
          />
        )}

        <Link className="case-next" href={workPath(locale, next.slug)}>
          <span>{labels.next}</span>
          <strong>{next.title}</strong>
        </Link>
      </main>
      <Footer dict={dict} />
    </>
  );
}

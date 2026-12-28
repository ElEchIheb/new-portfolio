import type { Dictionary } from "@/content";
import { PROFILE } from "@/content/site";
import { certificateImage, portrait } from "@/lib/images";
import { personJsonLd } from "@/lib/seo";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { ExternalLink } from "./ExternalLink";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Intro } from "./Intro";
import { Nav } from "./Nav";
import { Opening } from "./Opening";
import { Picture } from "./Picture";
import { Skills } from "./Skills";
import { Work } from "./Work";

export function HomePage({ dict }: { dict: Dictionary }) {
  const { locale, about, certificates, projects, more, work } = dict;
  const scanned = certificates.items.flatMap(({ image, title, issuer, date }) =>
    image
      ? [{ image: certificateImage(image), alt: `${certificates.alt}: ${title}`, title, detail: [issuer, date].filter(Boolean).join(", ") }]
      : [],
  );
  const listed = certificates.items.filter((item) => !item.image);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(dict)).replace(/</g, "\\u003c") }}
      />
      <Intro skipLabel={dict.intro.skip} />
      <Nav dict={{ locale, nav: dict.nav }} otherHref={locale === "en" ? "/fr" : "/"} isHome />

      <main id="content" tabIndex={-1}>
        <Opening dict={{ locale, hero: dict.hero, statement: dict.statement }} />

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="about-photo">
            <Picture image={portrait("sweater")} alt={about.photoAlt} sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div className="about-text">
            <h2 id="about-title">{about.title}</h2>
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <dl>
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="about-actions">
              <a className="button" href={PROFILE.cv.en} download>
                {about.cvEn}
              </a>
              <a className="button button-quiet" href={PROFILE.cv.fr} download>
                {about.cvFr}
              </a>
            </div>
          </div>
        </section>

        <Skills dict={dict.skills} />
        <Work dict={{ locale, work, projects, external: dict.external }} />

        <section className="more" aria-labelledby="more-title">
          <h2 id="more-title">{work.moreTitle}</h2>
          <ul>
            {more.map((project) => {
              const row = (
                <>
                  <span className="more-title">{project.title}</span>
                  <span>{project.kind}</span>
                  <span>{project.stack}</span>
                </>
              );
              return (
                <li key={project.title}>
                  {project.href ? (
                    <ExternalLink className="more-row" href={project.href} hint={dict.external} cursor="GitHub">
                      {row}
                    </ExternalLink>
                  ) : (
                    <div className="more-row">{row}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <ExternalLink className="button button-quiet" href={PROFILE.github} hint={dict.external}>
            {work.all}
          </ExternalLink>
        </section>

        <Experience dict={dict.experience} />

        <section id="certificates" className="certificates" aria-labelledby="certificates-title">
          <p className="award">
            <strong>{certificates.award}</strong> {certificates.awardPlace}
          </p>
          <h2 id="certificates-title">{certificates.title}</h2>
          <Gallery
            className="certificates-grid"
            items={scanned}
            labels={dict.lightbox}
            openLabel={certificates.open}
            sizes="(min-width: 900px) 20vw, 45vw"
          />
          <ul className="certificates-list">
            {listed.map((item) => (
              <li key={item.title}>
                <p className="gallery-title">{item.title}</p>
                <p className="gallery-detail">{[item.issuer, item.date].filter(Boolean).join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <Contact dict={dict.contact} external={dict.external} />
      </main>
      <Footer dict={dict} />
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homePath, type Dictionary } from "@/content";
import { PROFILE } from "@/content/site";

interface Props {
  dict: Pick<Dictionary, "locale" | "nav">;
  /** Same page in the other language. */
  otherHref: string;
  /** True on the home page, where section links are plain anchors. */
  isHome?: boolean;
}

export function Nav({ dict: { locale, nav }, otherHref, isHome = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const home = homePath(locale);
  const other = locale === "en" ? "fr" : "en";
  const section = (href: string) => (isHome ? href : `${home}${href}`);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const languageLink = (
    <Link className="nav-lang" href={otherHref} hrefLang={other} lang={other} aria-label={nav.switchLabel}>
      {nav.switchTo}
    </Link>
  );

  return (
    <header className="nav" data-scrolled={scrolled || undefined} data-home={isHome || undefined}>
      <Link className="nav-name" href={home} aria-label={nav.home}>
        {PROFILE.name}
      </Link>
      <nav aria-label={nav.label} className="nav-links">
        {nav.items.map((item) => (
          <a key={item.href} href={section(item.href)}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="nav-tools">
        {languageLink}
        <a className="nav-cv" href={PROFILE.cv[locale]} download>
          {nav.cv}
        </a>
        <button type="button" className="nav-menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          {nav.menu}
        </button>
      </div>

      <dialog ref={menu} className="menu" aria-label={nav.menu}>
        <button type="button" className="menu-close" onClick={() => menu.current?.close()}>
          {nav.close}
        </button>
        <nav aria-label={nav.label}>
          {nav.items.map((item) => (
            <a key={item.href} href={section(item.href)} onClick={() => menu.current?.close()}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={PROFILE.cv[locale]} download>
            {nav.cv}
          </a>
          {languageLink}
        </div>
      </dialog>
    </header>
  );
}

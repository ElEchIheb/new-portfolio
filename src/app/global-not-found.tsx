import "./globals.css";
import type { Metadata } from "next";
import { mona } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Page not found | Iheb El Ech",
  robots: { index: false },
};

/** Served for unknown addresses in both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        <main className="missing">
          <h1>This page doesn&apos;t exist</h1>
          <p>The address may have changed with the new site.</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- leaves the 404 document with a full load */}
          <a className="button" href="/">
            Go to the home page
          </a>
          <p lang="fr">
            Cette page n&apos;existe pas. <a href="/fr">Aller à l&apos;accueil en français</a>
          </p>
        </main>
      </body>
    </html>
  );
}

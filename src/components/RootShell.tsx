import type { ReactNode } from "react";
import type { Dictionary } from "@/content";
import { mona } from "@/lib/fonts";
import { Cursor } from "./Cursor";

/**
 * Runs before first paint. Marks that scripts work, and starts the intro when a home
 * page is reloaded or opened from outside the site (not when coming back from another
 * page of it). CSS alone can end the intro, so the page never stays covered if a later
 * script fails.
 */
const BOOT = `(function(){var d=document.documentElement;d.classList.add("js");try{
var n=performance.getEntriesByType("navigation")[0],reload=n&&n.type==="reload";
var inside=document.referrer.indexOf(location.origin+"/")===0||(n&&n.type==="back_forward");
if(/^\\/(fr\\/?)?$/.test(location.pathname)&&(reload||!inside)&&
!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="run";if(!location.hash)history.scrollRestoration="manual"}}catch(e){}})()`;

export function RootShell({ dict, children }: { dict: Dictionary; children: ReactNode }) {
  return (
    <html lang={dict.locale} className={mona.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <a className="skip-link" href="#content">
          {dict.nav.skip}
        </a>
        {children}
        <Cursor />
      </body>
    </html>
  );
}

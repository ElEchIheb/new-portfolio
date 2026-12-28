# 1. Static Next.js export with two root layouts

Status: accepted, 2026-12-28

## Context

The portfolio replaces an Angular app that rendered in the browser. It needs to be readable by search engines and language models, work in English and French, and stay cheap to host on Netlify. There is no login, form or database.

## Decision

- Next.js App Router with `output: "export"`: every page is an HTML file.
- English at `/` and French at `/fr` through two route groups, each with its own root layout so `<html lang>` is correct. Switching language is a full page load.
- Copy lives in typed dictionaries in `src/content`. No i18n library.
- Images are pre-sized WebP files behind a small `Picture` component, because the Next.js optimizer needs a server.
- Plain CSS with custom properties. Animation uses CSS and two small hooks, without an animation library.
- Matter.js is the only added dependency. Stable stacking and dragging of about 90 bodies is not worth writing by hand. It loads on demand.

## Consequences

- Any static host works, and a content change needs a rebuild.
- A 404 page needs the experimental `globalNotFound` flag, since there is no single root layout. Check it when upgrading Next.js.
- Anything that needs a server later, such as a contact form, needs an external service or a move away from the export.

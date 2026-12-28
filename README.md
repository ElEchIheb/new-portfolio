# Iheb El Ech, portfolio

Personal site in English (`/`) and French (`/fr`), with a case study page for each featured project. Next.js static export, no server.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | Writes the static site to `out/` |
| `npm run preview` | Serves `out/` on http://localhost:4173 the way Netlify does |
| `npm run check` | Checks links, images and metadata in `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | Route types and TypeScript |

## Edit the content

Every word lives in `src/content`. Components contain no copy.

| File | Contents |
|---|---|
| `site.ts` | Email, phone, profiles, CV paths, date of the last change |
| `skills.ts` | Skill names, shared by both languages |
| `en.ts`, `fr.ts` | Copy, projects, experience, certificates |

`types.ts` describes the shape, so a missing translation fails the type-check.

To add a featured project, append it to `projects` in both languages with the same `slug`, put its images in `public/work` as `name-720.webp` and `name-<width>.webp` (16:10), and register the width in `src/lib/images.ts`. The page, sitemap and `llms.txt` follow.

After changing content, set `UPDATED` in `site.ts` to the day of the change: the sitemap and the structured data tell search engines from it.

## The CVs

The LaTeX sources are `cv/Iheb_El_Ech_CV_EN.tex` and `cv/Iheb_El_Ech_CV_FR.tex`, the same files as the two Overleaf projects. After a change, compile with pdfLaTeX (twice) and copy the PDF to `public/cv` under the same name.

## How it is put together

- **Four exposures.** The hero has four portraits, from a white background to a black one, cropped so the eyes line up. Each verb owns one. The tone is stored on `<html data-tone>` and every color derives from it (`src/components/Opening.tsx`).
- **Intro.** Starts from a tiny inline script and plays in CSS on every load and reload, but not when moving between pages of the site. The page is complete underneath, and the overlay ends on its own if scripts fail.
- **Skills.** One Matter.js pile on every screen, loaded only when the section comes near. All the pieces fall first, then a note points at the filters. Reduced motion and "Read as a list" get a plain list.
- **Work.** A horizontal strip on wide screens and a deck of stacking cards on small ones, both laid out in CSS. JavaScript only writes scroll progress to `--p`. The last panel leads to the Tunivance portfolio.
- **Small screens.** The hero pins and changes tone as you scroll. Other movement uses CSS view timelines, so browsers without them get a still page.

Decisions are recorded in [docs/adr](docs/adr).

## Deploy

`netlify.toml` is ready: build with `npm run build`, publish `out`. It redirects the CV addresses of the previous site.

// Checks the static export in out/: links, images, headings, alternates and language parity.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "out";
const problems = [];
const isFile = (path) => existsSync(path) && statSync(path).isFile();
const resolvePath = (path) => [join(root, path), `${join(root, path)}.html`, join(root, path, "index.html")].find(isFile);
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

const pages = readdirSync(root, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".html"));
const ids = new Map(pages.map((page) => [join(root, page), new Set(all(readFileSync(join(root, page), "utf8"), /\sid="([^"]+)"/g))]));

for (const page of pages) {
  const file = join(root, page);
  const html = readFileSync(file, "utf8");
  const report = (message) => problems.push(`${page}: ${message}`);

  for (const href of new Set(all(html, /<a\b[^>]*\shref="([^"]+)"/g))) {
    if (/^(https:|mailto:|tel:)/.test(href)) continue;
    const [path, hash] = href.split("#");
    const target = path === "" ? file : resolvePath(path);
    if (!target) report(`broken link ${href}`);
    else if (hash && !ids.get(target)?.has(hash)) report(`missing anchor ${href}`);
  }
  for (const list of all(html, /\ssrcSet="([^"]+)"/gi)) {
    for (const item of list.split(", ")) {
      const src = item.split(" ")[0];
      if (!isFile(join(root, src))) report(`missing image ${src}`);
    }
  }
  if (all(html, /(<img\b(?![^>]*\salt=)[^>]*>)/g).length) report("image without alt");
  if (all(html, /(<h1\b)/g).length !== 1) report("expected exactly one h1");
  if (!/<html[^>]*\slang="(en|fr)"/.test(html)) report("missing language");
  if (/^(404|_not-found)/.test(page)) continue;
  for (const needed of ['rel="canonical"', 'hrefLang="fr"', 'property="og:image"', 'name="description"']) {
    if (!html.toLowerCase().includes(needed.toLowerCase())) report(`missing ${needed}`);
  }
}

const english = pages.filter((page) => /^(index|work[\\/])/.test(page)).length;
const french = pages.filter((page) => /^fr(\.html|[\\/]work)/.test(page)).length;
if (english !== french) problems.push(`${english} English pages but ${french} French pages`);
for (const file of ["robots.txt", "sitemap.xml", "llms.txt", "404.html", "og.jpg"]) {
  if (!isFile(join(root, file))) problems.push(`missing ${file}`);
}

console.log(`${pages.length} pages checked, ${problems.length} problems`);
problems.forEach((problem) => console.log(`- ${problem}`));
process.exitCode = problems.length ? 1 : 0;

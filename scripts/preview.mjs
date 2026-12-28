// Serves the static export in out/ the way Netlify does: clean URLs and 404.html.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};
const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const target = join(root, path);
  const inside = target === root || target.startsWith(root + sep);
  const file = inside && [target, `${target.replace(/[\\/]$/, "")}.html`, join(target, "index.html")].find(isFile);
  const served = file || join(root, "404.html");
  response.writeHead(file ? 200 : 404, { "Content-Type": types[extname(served)] ?? "application/octet-stream" });
  createReadStream(served).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));

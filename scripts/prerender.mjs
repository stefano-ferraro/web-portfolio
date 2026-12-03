// Dopo la build: scrive un HTML già pronto per ogni pagina (testi leggibili da Google
// anche senza JavaScript), aggiunge la Content Security Policy e genera la sitemap.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const { ROUTES, SITE } = await import(pathToFileURL(path.join(root, "src/routes.js")).href);

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "upgrade-insecure-requests",
].join("; ");

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--app-->") || !template.includes("<!--head-->")) {
  throw new Error("Segnaposto mancanti in index.html");
}

for (const route of ROUTES) {
  const { html, head } = render(route);
  const out = template
    .replace("<!--csp-->", `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`)
    .replace('<html lang="it">', `<html lang="${route.lang}">`)
    .replace("<!--head-->", head)
    .replace("<!--app-->", html);
  const file = path.join(dist, route.path, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log("pre-render:", route.path);
}

const urls = ROUTES.map((r) => `  <url><loc>${SITE}${r.path}</loc></url>`).join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("sitemap.xml scritta, dist-ssr rimossa");

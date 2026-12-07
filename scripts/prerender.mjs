// Renders every route to static HTML in dist/, so pages are complete without JavaScript (the hero
// shapes sit still at their start positions) and paint fast. Also writes dist/sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist`;
const { routes, render, renderHead, SITE_URL } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);

const templates = {
  home: readFileSync(`${dist}/index.html`, 'utf8'),
  page: readFileSync(`${dist}/page.html`, 'utf8'),
};
for (const [name, html] of Object.entries(templates)) {
  if (!html.includes('<!--app-html-->')) throw new Error(`Placeholder <!--app-html--> not found in the ${name} template`);
}

for (const route of routes) {
  let html = templates[route.template].replace('<!--app-html-->', render(route.path));
  if (route.template === 'page') html = html.replace('<!--app-head-->', renderHead(route));
  mkdirSync(`${dist}${route.path}`, { recursive: true });
  writeFileSync(`${dist}${route.path}index.html`, html);
}

rmSync(`${dist}/page.html`);
writeFileSync(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
rmSync(`${root}dist-ssr`, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages and the sitemap`);

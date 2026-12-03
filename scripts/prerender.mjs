// Renders each page to static HTML and writes it into its built HTML file, so pages are complete
// without JavaScript (the hero shapes sit still at their start positions) and paint fast.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);

const PAGES = [
  ['home', 'dist/index.html'],
  ['privacy', 'dist/privacy/index.html'],
];

for (const [page, path] of PAGES) {
  const file = `${root}${path}`;
  const html = readFileSync(file, 'utf8');
  if (!html.includes('<!--app-html-->')) throw new Error(`Placeholder <!--app-html--> not found in ${path}`);
  writeFileSync(file, html.replace('<!--app-html-->', render(page)));
  console.log(`Prerendered ${path}`);
}
rmSync(`${root}dist-ssr`, { recursive: true, force: true });

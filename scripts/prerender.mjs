// Renders the app to static HTML and writes it into dist/index.html, so the page is complete
// without JavaScript (shapes sit still at their start positions) and paints fast.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);
const file = `${root}dist/index.html`;
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-html-->')) throw new Error('Placeholder <!--app-html--> not found in dist/index.html');
writeFileSync(file, html.replace('<!--app-html-->', render()));
rmSync(`${root}dist-ssr`, { recursive: true, force: true });
console.log('Prerendered dist/index.html');

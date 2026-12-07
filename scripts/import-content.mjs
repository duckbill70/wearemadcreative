// Imports the old WordPress site's journal content into the new site.
//
// Reads:  content/wordpress/posts.json, content/wordpress/media.json, content/projects.json, content/approach.json, content/about.json
// Writes: src/content/{posts,projects,approach,about}.json  (clean content the pages render)
//         public/media/**.webp       (images, resized to 640 and 1280px wide)
//         public/_redirects          (old WordPress URLs → new pages)
//
// Downloads are cached in .cache/import, so re-running is quick. Run with: npm run import-content
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import sanitizeHtml from 'sanitize-html';
import { decodeHTML } from 'entities';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => JSON.parse(readFileSync(`${root}${p}`, 'utf8'));
const CACHE = `${root}.cache/import`;
const WIDTHS = [640, 1280];
const EMAIL_TOKEN = '{{email}}';

mkdirSync(CACHE, { recursive: true });

async function download(url) {
  const file = `${CACHE}/${createHash('sha1').update(url).digest('hex')}`;
  if (!existsSync(file)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} downloading ${url}`);
    const type = res.headers.get('content-type') || '';
    if (!type.startsWith('image/')) throw new Error(`Not an image (${type}): ${url}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return file;
}

/** Download an image and write WebP versions. Returns { src, w, h, widths } where src has no width/extension. */
async function image(url, outBase) {
  const file = await download(url);
  const meta = await sharp(file).rotate().metadata();
  const srcW = meta.autoOrient?.width ?? meta.width;
  const srcH = meta.autoOrient?.height ?? meta.height;
  // 640 and 1280 wide, or the original width when it's in between or smaller (never upscaled)
  const top = Math.min(srcW, WIDTHS[WIDTHS.length - 1]);
  const widths = [...new Set([...WIDTHS.filter((w) => w < top), top])];
  mkdirSync(`${root}public${outBase.slice(0, outBase.lastIndexOf('/'))}`, { recursive: true });
  for (const w of widths) {
    await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 76 }).toFile(`${root}public${outBase}-${w}.webp`);
  }
  return { src: outBase, w: top, h: Math.round((srcH * top) / srcW), widths };
}

const text = (html) => decodeHTML(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function excerpt(html, max = 180) {
  const t = text(html);
  if (t.length <= max) return t;
  return `${t.slice(0, t.lastIndexOf(' ', max)).replace(/[,;:–—-]$/, '')}…`;
}

async function cleanPostHtml(html, slug) {
  let out = sanitizeHtml(html, {
    allowedTags: ['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'br', 'blockquote', 'figure', 'img', 'figcaption'],
    allowedAttributes: { a: ['href'], img: ['src', 'alt'] },
    allowedSchemes: ['http', 'https', 'mailto'],
    transformTags: { h4: 'h3', b: 'strong', i: 'em' },
    exclusiveFilter: (frame) => frame.tag === 'p' && !frame.text.replace(/ /g, '').trim() && !frame.mediaChildren?.length,
  });
  out = out
    .replace(/&nbsp;| /g, ' ')
    .replace(/<(h[23])>([\s\S]*?)<\/\1>/g, (_, tag, inner) => `<${tag}>${inner.replace(/<\/?strong>/g, '').trim()}</${tag}>`)
    .replace(/<p>\s*(<br \/>\s*)+/g, '<p>')
    .replace(/(\s*<br \/>)+\s*<\/p>/g, '</p>')
    .replace(/\n{2,}/g, '\n')
    .trim();
  // The studio's main address comes from site-config.json at render time.
  out = out.replace(/(mailto:)?hello@wearemadcreative\.com/gi, (_, m) => (m ? `mailto:${EMAIL_TOKEN}` : EMAIL_TOKEN));
  // Images inside posts: bring them across and serve the local copy.
  let n = 0;
  const imgs = [...out.matchAll(/<img src="([^"]+)"( alt="([^"]*)")? \/>/g)];
  for (const m of imgs) {
    n += 1;
    const img = await image(m[1].replace(/^http:/, 'https:'), `/media/journal/${slug}-inline-${n}`);
    const srcset = img.widths.map((w) => `${img.src}-${w}.webp ${w}w`).join(', ');
    out = out.replace(
      m[0],
      `<img src="${img.src}-${img.w}.webp" srcset="${srcset}" sizes="(max-width: 767px) 100vw, 720px" width="${img.w}" height="${img.h}" alt="${m[3] ?? ''}" loading="lazy" decoding="async" />`,
    );
  }
  return out;
}

const posts = read('content/wordpress/posts.json');
const media = read('content/wordpress/media.json');
const { projects } = read('content/projects.json');
const approach = read('content/approach.json');

rmSync(`${root}public/media`, { recursive: true, force: true });

const outPosts = [];
for (const p of posts) {
  const html = await cleanPostHtml(p.content, p.slug);
  const words = text(html).split(' ').length;
  const coverUrl = media[String(p.featured_media)];
  outPosts.push({
    slug: p.slug,
    title: decodeHTML(p.title).replace(/\.$/, '').trim(),
    date: p.date.slice(0, 10),
    excerpt: excerpt(p.excerpt || p.content),
    readingMinutes: Math.max(1, Math.round(words / 200)),
    cover: coverUrl ? await image(coverUrl, `/media/journal/${p.slug}`) : null,
    html,
    oldPath: new URL(p.link).pathname,
  });
  process.stdout.write('.');
}
outPosts.sort((a, b) => b.date.localeCompare(a.date));

const outProjects = [];
for (const p of projects) {
  const images = [];
  for (const [i, img] of p.images.entries()) {
    images.push({ ...(await image(img.url, `/media/work/${p.slug}/${i + 1}`)), alt: img.alt });
    process.stdout.write('.');
  }
  const { _note, images: _src, ...rest } = p;
  outProjects.push({ ...rest, images });
}

const outApproach = {};
for (const key of ['design', 'marketing']) {
  const a = approach[key];
  const images = [];
  for (const [i, img] of a.images.entries()) {
    images.push({ ...(await image(img.url, `/media/${key}/${i + 1}`)), alt: img.alt });
    process.stdout.write('.');
  }
  outApproach[key] = { ...a, images };
}

const aboutSrc = read('content/about.json');
const outAbout = {};
for (const [key, img] of Object.entries(aboutSrc.images)) {
  outAbout[key] = { ...(await image(img.url, `/media/about/${key}`)), alt: img.alt };
  process.stdout.write('.');
}

// Separate files so a page only bundles the content it uses (the home page needs just the projects).
const note = 'Generated by scripts/import-content.mjs. Edit content/*.json and re-run instead of editing this file.';
const writeJson = (name, data) => writeFileSync(`${root}src/content/${name}.json`, `${JSON.stringify({ _generated: note, ...data }, null, 1)}\n`);
writeJson('posts', { posts: outPosts.map(({ oldPath, ...p }) => p) });
writeJson('projects', { projects: outProjects });
writeJson('approach', { approach: outApproach });
writeJson('about', { about: outAbout });

// Old WordPress URLs → new pages (Cloudflare Pages _redirects format)
const redirects = [
  '# Generated by scripts/import-content.mjs: old WordPress URLs → new pages',
  '/blog /journal/ 301',
  '/blog/ /journal/ 301',
  '/projects /journal/#projects 301',
  '/projects/ /journal/#projects 301',
  '/design /journal/#design 301',
  '/design/ /journal/#design 301',
  '/marketing /journal/#marketing 301',
  '/marketing/ /journal/#marketing 301',
  '/about-us /about/ 301',
  '/about-us/ /about/ 301',
  '/about-lucy /about/#lucy 301',
  '/about-lucy/ /about/#lucy 301',
  '/project/:slug /work/:slug/ 301',
  '/project/:slug/ /work/:slug/ 301',
  ...outPosts.flatMap((p) => {
    const old = posts.find((x) => x.slug === p.slug);
    const path = new URL(old.link).pathname.replace(/\/$/, '');
    return [`${path} /journal/${p.slug}/ 301`, `${path}/ /journal/${p.slug}/ 301`];
  }),
];
writeFileSync(`${root}public/_redirects`, `${redirects.join('\n')}\n`);

console.log(`\nImported ${outPosts.length} posts, ${outProjects.length} projects, design and marketing.`);

# wearemadcreative.com: home page

React + Vite + TypeScript, prerendered to static HTML at build time and deployed to Cloudflare Pages.
Built from `handoff/BRIEF.md` (design R3 B "Soft Power").

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22, see `.node-version`) |
| `npm run dev` | Local dev server at http://localhost:5173 |
| `npm run build` | Type-check, build, and prerender the page into `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run og` | Re-render `public/og-image.png` (1200×630) from `handoff/graphics/hero-composition.svg` |

## Where things live

- `public/site-config.json`: the **single source of truth** for prices, hours, email and policies. The home
  page imports it at build time (the Mentoring price and the contact email), and it's served at
  `/site-config.json` for the customer portal. Edit it, then rebuild.
- `src/links.ts`: every link target on the page, including the open items (portal URL, discovery-call
  booking, Journal/service/project routes).
- `src/lib/floatingShapes.ts`: hero physics, copied unchanged from the handoff. Wired up in
  `src/components/ShapeStage.tsx`, which scales the shapes to the stage.
- `src/styles/design-tokens.css`: design tokens, unchanged from the handoff. Responsive sizes are in
  `src/styles/global.css`.
- `scripts/prerender.mjs`: writes the server-rendered HTML into `dist/index.html`, so the page works and
  paints without JavaScript.

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`
- Environment variable (optional): `CF_BEACON_TOKEN`, the Cloudflare Web Analytics site token. When it's
  set, the cookieless beacon is added to the page. Alternatively, enable Web Analytics on the Pages
  project in the Cloudflare dashboard, which injects it automatically; use one or the other, not both.
- `public/_headers` sets long-lived caching for hashed assets and fonts, plus basic security headers.
  `public/404.html` is served for unknown routes.

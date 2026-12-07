import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://wearemadcreative.com';

/**
 * Injects values from public/site-config.json (the single source of truth) into index.html:
 * the LocalBusiness / ProfessionalService JSON-LD, plus the optional Cloudflare Web Analytics beacon.
 */
function siteHead(beaconToken: string | undefined): Plugin {
  return {
    name: 'mc-site-head',
    transformIndexHtml() {
      const cfg = JSON.parse(
        readFileSync(fileURLToPath(new URL('./public/site-config.json', import.meta.url)), 'utf8'),
      );
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': ['LocalBusiness', 'ProfessionalService'],
        name: cfg.brand.name,
        email: cfg.brand.email,
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        logo: `${SITE_URL}/favicon.svg`,
        description:
          'Creators and innovators of business change. We build beautiful functional websites, create vibrant marketing strategies, and eye-catching design for our clients.',
        address: { '@type': 'PostalAddress', addressRegion: cfg.brand.location, addressCountry: 'GB' },
        areaServed: [
          { '@type': 'AdministrativeArea', name: `${cfg.brand.location}, UK` },
        ],
        knowsAbout: ['Website design', 'Graphic design', 'Branding', 'Marketing', 'Business mentoring'],
      };
      const tags: HtmlTagDescriptor[] = [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd),
          injectTo: 'head',
        },
      ];
      if (beaconToken) {
        tags.push({
          tag: 'script',
          attrs: {
            defer: true,
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token: beaconToken }),
          },
          injectTo: 'body',
        });
      }
      return tags;
    },
  };
}

/**
 * Dev server: renders every page except the home page on the server, like the production build,
 * using page.html (the home page is index.html and renders in the browser in dev).
 */
function devPages(): Plugin {
  return {
    name: 'mc-dev-pages',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '/').split('?')[0];
        if (url === '/' || url === '/index.html' || /\.[a-z0-9]+$/i.test(url) || /^\/(@|src\/|node_modules\/)/.test(url)) {
          return next();
        }
        try {
          const path = url.endsWith('/') ? url : `${url}/`;
          const mod = await server.ssrLoadModule('/src/entry-server.tsx');
          const route = mod.routes.find((r: { path: string }) => r.path === path);
          if (!route) return next();
          const template = readFileSync(fileURLToPath(new URL('./page.html', import.meta.url)), 'utf8');
          const html = (await server.transformIndexHtml(url, template))
            .replace('<!--app-head-->', mod.renderHead(route))
            .replace('<!--app-html-->', mod.render(path));
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (e) {
          server.ssrFixStacktrace(e as Error);
          next(e);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), siteHead(env.CF_BEACON_TOKEN), devPages()],
    css: {
      modules: { generateScopedName: 'mc-[local]-[hash:base64:5]' },
    },
    build: {
      rollupOptions: {
        input: {
          home: fileURLToPath(new URL('./index.html', import.meta.url)),
          page: fileURLToPath(new URL('./page.html', import.meta.url)),
        },
      },
    },
  };
});

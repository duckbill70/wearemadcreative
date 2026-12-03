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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), siteHead(env.CF_BEACON_TOKEN)],
    css: {
      modules: { generateScopedName: 'mc-[local]-[hash:base64:5]' },
    },
    build: {
      rollupOptions: {
        input: {
          home: fileURLToPath(new URL('./index.html', import.meta.url)),
          privacy: fileURLToPath(new URL('./privacy/index.html', import.meta.url)),
        },
      },
    },
  };
});

import type { ReactNode } from 'react';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { JournalPage } from './pages/JournalPage';
import { ArticlePage } from './pages/ArticlePage';
import { ProjectPage } from './pages/ProjectPage';
import { AboutPage } from './pages/AboutPage';
import aboutData from './content/about.json';
import { coverOf, posts, projects, type Img } from './content/journal';
import { siteConfig } from './config';

export const SITE_URL = 'https://wearemadcreative.com';

export interface Route {
  path: string;
  /** 'home' uses index.html (full hydration); 'page' uses page.html (only the header is hydrated). */
  template: 'home' | 'page';
  title: string;
  description: string;
  image?: Img | null;
  article?: { date: string };
  render: () => ReactNode;
}

const trim = (s: string, max = 158) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max))}…`);

/** Every page on the site. The build prerenders each one; the dev server renders them on request. */
export const routes: Route[] = [
  {
    path: '/',
    template: 'home',
    title: 'madcreative | Websites, design & marketing for Kent businesses',
    description:
      'Creators and innovators of business change. We build beautiful functional websites, create vibrant marketing strategies, and eye-catching design for our clients.',
    render: () => <HomePage />,
  },
  {
    path: '/privacy/',
    template: 'page',
    title: 'Privacy policy | madcreative',
    description: 'How madcreative collects, uses and protects your personal information, and the rights you have over it.',
    render: () => <PrivacyPage />,
  },
  {
    path: '/about/',
    template: 'page',
    title: 'About | madcreative',
    description:
      'madcreative is a Kent creative studio led by Lucy, with a wider team of designers, developers, photographers and marketers behind every project.',
    image: (aboutData.about as { lucy: Img }).lucy,
    render: () => <AboutPage />,
  },
  {
    path: '/journal/',
    template: 'page',
    title: 'Journal | madcreative',
    description:
      'Ideas, projects and advice from madcreative, a Kent creative studio: articles on websites, marketing and design, and the stories behind our client work.',
    image: posts[0].cover,
    render: () => <JournalPage />,
  },
  ...posts.map<Route>((post) => ({
    path: `/journal/${post.slug}/`,
    template: 'page',
    title: `${post.title} | madcreative`,
    description: trim(post.excerpt),
    image: post.cover,
    article: { date: post.date },
    render: () => <ArticlePage post={post} />,
  })),
  ...projects.map<Route>((project) => ({
    path: `/work/${project.slug}/`,
    template: 'page',
    title: `${project.name}: ${project.services} | madcreative`,
    description: trim(project.body[0]),
    image: coverOf(project),
    render: () => <ProjectPage project={project} />,
  })),
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** <head> tags for a page built from page.html (the home page's are in index.html). */
export function renderHead(route: Route): string {
  const url = `${SITE_URL}${route.path}`;
  const image = route.image
    ? { url: `${SITE_URL}${route.image.src}-${route.image.widths[route.image.widths.length - 1]}.webp`, w: route.image.w, h: route.image.h }
    : { url: `${SITE_URL}/og-image.png`, w: 1200, h: 630 };
  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route.article ? 'article' : 'website'}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:site_name" content="${esc(siteConfig.brand.name)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:image" content="${image.url}" />`,
    `<meta property="og:image:width" content="${image.w}" />`,
    `<meta property="og:image:height" content="${image.h}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (route.article) {
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: route.title.replace(/ \| madcreative$/, ''),
      description: route.description,
      datePublished: route.article.date,
      image: image.url,
      url,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: siteConfig.brand.name, url: SITE_URL },
      publisher: { '@type': 'Organization', name: siteConfig.brand.name, url: SITE_URL },
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}

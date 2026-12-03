import { siteConfig } from './config';

/**
 * Every link target on the page, in one place.
 * Open items (BRIEF §8): portal URL, single-page anchors vs separate routes, and the
 * discovery-call booking method. Change them here once they're decided.
 */
const email = siteConfig.brand.email;

export const links = {
  home: '/',
  // Working assumption from the brief
  clientLogin: 'https://portal.wearemadcreative.com',
  // Single page with anchors for now; Journal is assumed to become its own route
  nav: [
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'mentoring', label: 'Mentoring', href: '#mentoring' },
    { id: 'journal', label: 'Journal', href: '/journal/' },
    { id: 'about', label: 'About', href: '#about' },
  ],
  startProject: '#contact',
  // Until a booking tool is chosen, a discovery call is booked by email
  discoveryCall: `mailto:${email}?subject=${encodeURIComponent('Discovery call')}`,
  chat: `mailto:${email}?subject=${encodeURIComponent('Hello madcreative')}`,
  email: `mailto:${email}`,
  privacy: '/privacy/',
  service: (slug: string) => `/services/${slug}/`,
  project: (slug: string) => `/work/${slug}/`,
} as const;

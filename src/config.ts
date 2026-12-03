/**
 * Shared site config: public/site-config.json is the single source of truth for prices, hours,
 * email and policies across the site and the customer portal. It is imported at build time so the
 * values are in the prerendered HTML; the same file is also served at /site-config.json for the portal.
 * Never hard-code a value this file holds.
 */
import raw from '../public/site-config.json';

export interface SiteConfig {
  brand: { name: string; email: string; phone: string | null; location: string };
  currency: string;
  mentoring: { priceMonthly: number; sessions: number; sessionLengthHours: number };
}

export const siteConfig: SiteConfig = raw;

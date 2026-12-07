import postData from './posts.json';
import approachData from './approach.json';
import { siteConfig } from '../config';
import type { Img } from './projects';

export * from './projects';

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readingMinutes: number;
  cover: Img | null;
  html: string;
}

export interface Approach {
  title: string;
  body: string[];
  quote?: { text: string; by: string };
  list?: [string, string][];
  images: Img[];
}

export const posts = postData.posts as Post[];
export const approach = approachData.approach as { design: Approach; marketing: Approach };

/** The post body with the studio email from site-config.json filled in. */
export const postHtml = (p: Post) => p.html.replaceAll('{{email}}', siteConfig.brand.email);

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T00:00:00Z`));

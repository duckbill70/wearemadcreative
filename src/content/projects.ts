import data from './projects.json';

/** An image imported by scripts/import-content.mjs: WebP files at `${src}-${width}.webp`. */
export interface Img {
  src: string;
  w: number;
  h: number;
  widths: number[];
  alt?: string;
}

export interface Project {
  slug: string;
  name: string;
  services: string;
  body: string[];
  website?: string;
  credit?: { text: string; name: string; url: string };
  cover: number;
  images: Img[];
}

export const projects = data.projects as Project[];
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const coverOf = (p: Project) => p.images[p.cover] ?? p.images[0];

import { StrictMode, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/global.css';

/** Production pages are prerendered (scripts/prerender.mjs), so hydrate them; dev renders fresh. */
export function mount(page: ReactNode) {
  const root = document.getElementById('root')!;
  const app = <StrictMode>{page}</StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

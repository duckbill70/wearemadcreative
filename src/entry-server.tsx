import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { routes } from './routes';

export { routes, renderHead, SITE_URL } from './routes';

export function render(path: string): string {
  const route = routes.find((r) => r.path === path);
  if (!route) throw new Error(`No route for ${path}`);
  return renderToString(<StrictMode>{route.render()}</StrictMode>);
}

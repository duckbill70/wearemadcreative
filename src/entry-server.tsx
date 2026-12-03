import { StrictMode, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';

const PAGES: Record<string, () => ReactNode> = {
  home: () => <HomePage />,
  privacy: () => <PrivacyPage />,
};

export function render(page: string): string {
  const make = PAGES[page];
  if (!make) throw new Error(`Unknown page: ${page}`);
  return renderToString(<StrictMode>{make()}</StrictMode>);
}

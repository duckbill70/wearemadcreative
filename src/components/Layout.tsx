import type { ReactNode } from 'react';
import { Header, type NavId } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  current?: NavId;
  onPrivacyPage?: boolean;
  children: ReactNode;
}

export function Layout({ current, onPrivacyPage, children }: LayoutProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container">
        {/* On pages without other interactive parts, only this header is hydrated (src/entries/static.tsx). */}
        <div id="header-island" data-current={current ?? ''}>
          <Header current={current} />
        </div>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer onPrivacyPage={onPrivacyPage} />
      </div>
    </>
  );
}

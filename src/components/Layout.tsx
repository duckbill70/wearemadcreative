import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  current?: Parameters<typeof Header>[0]['current'];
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
        <Header current={current} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer onPrivacyPage={onPrivacyPage} />
      </div>
    </>
  );
}

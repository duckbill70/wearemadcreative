// Client script for pages built from page.html. The page is complete prerendered HTML; the only
// interactive part is the header's mobile menu, so only the header is hydrated.
import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { Header, type NavId } from '../components/Header';
import '../styles/global.css';

// The page components render only on the server, so their styles are imported here to be bundled.
// Vite drops a CSS module (styles included) when its class names go unused, so they're referenced below.
import cards from '../components/Cards.module.css';
import pageIntro from '../components/PageIntro.module.css';
import closingCta from '../components/ClosingCta.module.css';
import footer from '../components/Footer.module.css';
import privacyPage from '../pages/PrivacyPage.module.css';
import journalPage from '../pages/JournalPage.module.css';
import articlePage from '../pages/ArticlePage.module.css';
import projectPage from '../pages/ProjectPage.module.css';
import aboutPage from '../pages/AboutPage.module.css';

(globalThis as { __mcStyles?: unknown }).__mcStyles = [
  cards,
  pageIntro,
  closingCta,
  footer,
  privacyPage,
  journalPage,
  articlePage,
  projectPage,
  aboutPage,
];

const island = document.getElementById('header-island');
if (island) {
  const current = (island.dataset.current || undefined) as NavId | undefined;
  hydrateRoot(
    island,
    <StrictMode>
      <Header current={current} />
    </StrictMode>,
  );
}

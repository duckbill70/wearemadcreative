import { Header } from './components/Header';
import { HeroHeadline } from './components/HeroHeadline';
import { ShapeStage } from './components/ShapeStage';
import { Positioning } from './components/Positioning';
import { Services } from './components/Services';
import { Framework } from './components/Framework';
import { Work } from './components/Work';
import { Testimonials } from './components/Testimonials';
import { ClosingCta } from './components/ClosingCta';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container">
        <Header />
        <main id="main" tabIndex={-1}>
          <HeroHeadline />
          <ShapeStage />
          <Positioning />
          <Services />
          <Framework />
          <Work />
          <Testimonials />
          <ClosingCta />
        </main>
        <Footer />
      </div>
    </>
  );
}

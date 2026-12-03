import { Layout } from '../components/Layout';
import { HeroHeadline } from '../components/HeroHeadline';
import { ShapeStage } from '../components/ShapeStage';
import { Positioning } from '../components/Positioning';
import { Services } from '../components/Services';
import { Framework } from '../components/Framework';
import { Work } from '../components/Work';
import { Testimonials } from '../components/Testimonials';
import { ClosingCta } from '../components/ClosingCta';

export function HomePage() {
  return (
    <Layout current="services">
      <HeroHeadline />
      <ShapeStage />
      <Positioning />
      <Services />
      <Framework />
      <Work />
      <Testimonials />
      <ClosingCta />
    </Layout>
  );
}

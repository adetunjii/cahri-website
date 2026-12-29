import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/features/hero/Hero';
import { Intro } from '@/features/intro/Intro';
import { Work } from '@/features/work/Work';
import { Research } from '@/features/research/Research';
import { Partner } from '@/features/partner/Partner';

import { LeadershipPage } from '@/features/leadership/LeadershipPage';
import { ContentPage } from '@/features/content/ContentPage';

export default function App() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
  if (slug && slug !== 'index.html') return (
    <>
      <div className="wrap">
        <Header />
        {slug === 'leadership' ? <LeadershipPage /> : <ContentPage slug={slug} />}
      </div>
      <Footer />
    </>
  );
  return (
    <>
      <div className="wrap">
        <Header />
        <Hero />
        <main>
          <Intro />
          <Work />
          <Research />
          <Partner />
        </main>
      </div>
      <Footer />
    </>
  );
}

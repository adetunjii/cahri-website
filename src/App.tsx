import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/features/hero/Hero';
import { Intro } from '@/features/intro/Intro';
import { Work } from '@/features/work/Work';
import { Research } from '@/features/research/Research';
import { Partner } from '@/features/partner/Partner';

export default function App() {
  return (
    <div className="wrap">
      <Header />
      <Hero />
      <main>
        <Intro />
        <Work />
        <Research />
        <Partner />
      </main>
      <Footer />
    </div>
  );
}

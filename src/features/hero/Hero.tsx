import { Fragment } from 'react';
import { Button } from '@/components/ui/Button';
import { PetriStage } from '@/features/petri-dish/PetriStage';
import { hero } from '@/data/content';
import { cssVars } from '@/utils/css';
import { cx } from '@/utils/cx';
import './Hero.css';

export function Hero() {
  const words = [
    ...hero.plain.map((text) => ({ text, accent: false })),
    ...hero.accent.map((text) => ({ text, accent: true })),
  ];
  const render = (w: { text: string; accent: boolean }, i: number) => (
    <Fragment key={w.text}>
      <span className={cx('w', w.accent && 'g')} style={cssVars({ '--i': i })}>{w.text}</span>{' '}
    </Fragment>
  );

  return (
    <header className="hero">
      <div>
        <h1>
          {words.slice(0, hero.plain.length).map(render)}
          <em>{words.slice(hero.plain.length).map((w, i) => render(w, i + hero.plain.length))}</em>
        </h1>
        <p className="lede">{hero.lede}</p>
        <div className="cta">
          <Button href="#research">Explore our research</Button>
          <Button href="#partner" variant="ghost">Partner with us</Button>
        </div>
      </div>
      <PetriStage />
    </header>
  );
}

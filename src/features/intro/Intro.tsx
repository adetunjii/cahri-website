import { Reveal } from '@/components/ui/Reveal';
import { areas, intro } from '@/data/content';
import { Stat } from './Stat';
import './Intro.css';

export function Intro() {
  return (
    <section className="sec intro" id="about" aria-labelledby="ev">
      <div className="intro-grid">
        <Reveal>
          <h2 id="ev">{intro.title}</h2>
          <p>{intro.body}</p>
        </Reveal>
        <Reveal as="dl" className="stats">
          {intro.stats.map((s) => <Stat key={s.label} {...s} />)}
        </Reveal>
      </div>
      <Reveal className="where">
        <span>Where we work</span>
        <ul>{areas.map((a) => <li key={a.slug}>{a.title}</li>)}</ul>
      </Reveal>
    </section>
  );
}

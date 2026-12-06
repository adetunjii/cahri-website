import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { areaHref, areas, ourWorkHref } from '@/data/content';
import './Work.css';

export function Work() {
  return (
    <section className="sec work" id="work" aria-labelledby="wk">
      <div className="head2">
        <h2 id="wk">Our areas of work</h2>
        <Button href={ourWorkHref} variant="ghost">Discover our approach</Button>
      </div>
      <div className="tiles">
        {areas.map((a) => (
          <Reveal as="a" key={a.slug} className="tile" href={areaHref(a)}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <span className="more">Learn more <i aria-hidden="true">↗</i></span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

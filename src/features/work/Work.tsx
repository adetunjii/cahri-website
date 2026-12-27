import { areaHref, areas, ourWorkHref } from '@/data/content';
import './Work.css';

export function Work() {
  return (
    <section className="sec work" id="work" aria-labelledby="wk">
      <div className="work-heading">
        <h2 id="wk">Our areas of work</h2>
        <a className="work-overview-link" href={ourWorkHref}>
          Discover our approach <span aria-hidden="true">→</span>
        </a>
      </div>
      <ul className="work-areas" role="list">
        {areas.map(area => (
          <li key={area.slug}>
            <a className="work-area" href={areaHref(area)}>
              <div className="work-area-copy">
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <span className="work-arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

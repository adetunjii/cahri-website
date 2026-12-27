import { intro } from '@/data/content';
import './Intro.css';

export function Intro() {
  return (
    <section className="sec intro" id="about" aria-labelledby="ev">
      <div className="intro-grid">
        <div>
          <h2 id="ev">{intro.title}</h2>
          <p>{intro.body}</p>
          <a className="intro-about-link" href="/about/">About CAHRI <span aria-hidden="true">→</span></a>
        </div>
        <nav className="intro-pathways" aria-label="Explore CAHRI">
          <ul>
            {intro.pathways.map(pathway => (
              <li key={pathway.href}>
                <a href={pathway.href}>
                  <span className="intro-pathway-copy">
                    <strong>{pathway.label}</strong>
                    <span>{pathway.description}</span>
                  </span>
                  <span className="intro-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

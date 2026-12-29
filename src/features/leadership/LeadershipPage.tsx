import { useEffect } from 'react';
import { leaders } from '@/data/leadership';
import { leadershipLinks } from '@/data/leadershipLinks';
import './LeadershipPage.css';

export function LeadershipPage() {
  useEffect(() => {
    document.title = 'Leadership | CAHRI';
  }, []);

  return (
    <main className="leadership-page sec">
      <a className="leadership-back" href="/about/">About CAHRI</a>
      <h1>Our leadership</h1>
      <p className="leadership-intro">
        CAHRI’s leadership team brings together expertise in health research, clinical practice,
        programme implementation, digital health and institutional development. Together,
        they guide our work to strengthen African-led research and the use of evidence in health policy and practice.
      </p>
      <div className="leadership-grid">
        {leaders.map((leader) => (
          <article className="leadership-profile" id={leader.id} key={leader.id} aria-labelledby={leader.id + '-name'}>
            <div className="leadership-profile-heading">
              {leader.portrait && (
                <span className="leadership-portrait">
                  <img src={leader.portrait} alt="" width="104" height="104" decoding="async" />
                </span>
              )}
              <div>
                <h2 id={leader.id + '-name'}>{leader.name}</h2>
                <p className="leadership-role">{leader.role}</p>
              </div>
            </div>
            <div className="leadership-biography">
              {leader.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {leadershipLinks[leader.id]?.length > 0 && (
              <ul className="leadership-links" aria-label={leader.name + ' professional links'}>
                {leadershipLinks[leader.id].map(link => (
                  <li key={link.href}>
                    <a href={link.href} aria-label={link.label + ' – ' + leader.name}>
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

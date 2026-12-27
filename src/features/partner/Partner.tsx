import { Button } from '@/components/ui/Button';
import { audienceHref, partner } from '@/data/content';
import './Partner.css';

const collaborationAreas: Record<string, string> = {
  Researchers: 'Joint research, evidence synthesis and academic collaboration.',
  'Health institutions': 'Health services research and practice improvement.',
  Policymakers: 'Evidence reviews, policy analysis and programme evaluation.',
  'Community organisations': 'Participatory research and community-informed action.',
  Funders: 'Support for research and sustainable African research capacity.',
};

export function Partner() {
  return (
    <section className="partner" id="partner" aria-labelledby="bw">
      <div className="partner-copy">
        <h2 id="bw">Partner with CAHRI</h2>
        <p>{partner.body}</p>
        <div className="partner-actions">
          <Button href={partner.contactHref + '?topic=partnership'}>Discuss a collaboration</Button>
          <a className="partner-principles" href="/partner/">Our partnership approach <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <ul className="partner-audiences" role="list" aria-label="Collaboration opportunities">
        {partner.audiences.map((audience) => (
          <li key={audience}>
            <a href={audienceHref(audience)}>
              <span className="partner-audience-copy">
                <strong>{audience}</strong>
                <span>{collaborationAreas[audience]}</span>
              </span>
              <span className="partner-arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { Button } from '@/components/ui/Button';
import { audienceHref, partner } from '@/data/content';
import './Partner.css';

export function Partner() {
  return (
    <section className="partner" id="partner" aria-labelledby="bw">
      <div className="pc">
        <h2 id="bw">{partner.title}</h2>
        <p>{partner.body}</p>
        <ul className="who">
          {partner.audiences.map((a) => (
            <li key={a}><a href={audienceHref(a)}>{a}</a></li>
          ))}
        </ul>
      </div>
      <Button href={partner.contactHref}>Start a conversation</Button>
    </section>
  );
}

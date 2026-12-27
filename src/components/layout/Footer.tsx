import { footer } from '@/data/content';
import './Footer.css';

export function Footer() {
  return (
    <footer>
      <div className="f-top">
        <p>{footer.blurb}</p>
        <div className="f-cols">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <b>{col.title}</b>
              {col.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="f-bot">
        <span>© {new Date().getFullYear()} CAHRI</span>
        <span>{footer.location}</span>
        {footer.socials.length > 0 && <span>
          {footer.socials.map((s, i) => (
            <span key={s.label}>{i > 0 && ' \u00a0 '}<a href={s.href}>{s.label}</a></span>
          ))}
        </span>}
      </div>
    </footer>
  );
}

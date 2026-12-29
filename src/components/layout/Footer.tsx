import { footer } from '@/data/content';
import logo from '@/assets/logo.png';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap f-inner">
        <div className="f-top">
          <div className="f-brand">
            <a className="f-logo" href="/" aria-label="CAHRI home">
              <img src={logo} alt="CAHRI" />
            </a>
            <p>{footer.blurb}</p>
            <p className="f-location">{footer.location}</p>
          </div>
          <nav className="f-cols" aria-label="Footer">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h2>{col.title}</h2>
                <ul role="list">
                  {col.links.map((link) => (
                    <li key={link.label}><a href={link.href}>{link.label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="f-bot">
          <span>© {new Date().getFullYear()} CAHRI</span>
          <a href="/privacy-notice/">Privacy notice</a>
          {footer.socials.map((social) => <a key={social.label} href={social.href}>{social.label}</a>)}
        </div>
      </div>
    </footer>
  );
}

import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { navLinks } from '@/data/content';
import logo from '@/assets/logo.png';
import './Header.css';

export function Header() {
  return (
    <nav aria-label="Main">
      <a className="logo" href="#" aria-label="CAHRI home">
        <img src={logo} alt="CAHRI" />
      </a>
      <ul>
        {navLinks.map((l) => (
          <li key={l.href} className="lnk"><a href={l.href}>{l.label}</a></li>
        ))}
        <li><ThemeToggle /></li>
        <li><Button href="#partner">Partner with us</Button></li>
      </ul>
    </nav>
  );
}

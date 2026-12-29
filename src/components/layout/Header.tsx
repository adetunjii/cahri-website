import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { navLinks } from '@/data/content';
import { cx } from '@/utils/cx';
import logo from '@/assets/cahri_logo.png';
import './Header.css';

const DESKTOP = '(min-width: 1051px)';

export function Header() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const currentPath = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
  const currentPage = (href: string) => currentPath === href.replace(/\/$/, '') ? 'page' as const : undefined;
  const close = () => setOpen(false);

  // While the menu is open: Escape or a tap outside closes it.
  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector<HTMLAnchorElement>('#primary-menu a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  // Growing back to desktop width closes it too.
  useEffect(() => {
    const mq = matchMedia(DESKTOP);
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <nav ref={navRef} aria-label="Main" className={cx('site-header', open && 'open')}>
      <a className="logo" href="/" aria-label="CAHRI home" onClick={close}>
        <img src={logo} alt="CAHRI" />
      </a>

      <ul id="primary-menu" className="links">
        {navLinks.map((l) => (
          <li key={l.href}><a href={l.href} aria-current={currentPage(l.href)} onClick={close}>{l.label}</a></li>
        ))}
        <li className="menu-cta"><Button href="/partner/" aria-current={currentPage('/partner/')} onClick={close}>Partner with us</Button></li>
      </ul>

      <div className="actions">
        <ThemeToggle />
        <Button className="nav-cta" href="/partner/" aria-current={currentPage('/partner/')}>Partner with us</Button>
        <button
          type="button"
          ref={menuButtonRef}
          className="burger"
          aria-expanded={open}
          aria-controls="primary-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

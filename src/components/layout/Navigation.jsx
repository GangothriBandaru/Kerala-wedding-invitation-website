import { useEffect, useState } from 'react';
import { wedding } from '../../data/wedding';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollLock } from '../../hooks/useScrollLock';
import { Lotus } from '../motifs/Motifs';
import './Navigation.css';

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'couple', label: 'Couple' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'celebrations', label: 'Celebrations' },
  { id: 'ceremony', label: 'Ceremony' },
  { id: 'venue', label: 'Venue' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'rsvp', label: 'RSVP' },
];

const IDS = NAV_ITEMS.map((n) => n.id);

export function Navigation({ visible }) {
  const active = useActiveSection(IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const cls = ['nav', visible && 'is-visible', scrolled && 'is-scrolled', menuOpen && 'is-menu-open']
    .filter(Boolean)
    .join(' ');

  return (
    <header className={cls}>
      <nav className="nav__bar container" aria-label="Main">
        <a href="#hero" className="nav__brand" aria-label="Back to top">
          <span className="nav__mono">{wedding.groom.initial}</span>
          <Lotus className="nav__lotus" />
          <span className="nav__mono">{wedding.bride.initial}</span>
        </a>

        <ul className="nav__links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div id="mobile-menu" className="nav__drawer" hidden={!menuOpen}>
        <ul>
          {NAV_ITEMS.map((item, i) => (
            <li key={item.id} style={{ '--i': i }}>
              <a href={`#${item.id}`} onClick={() => setMenuOpen(false)} className={active === item.id ? 'is-active' : undefined}>
                <span className="nav__drawer-num">{String(i + 2).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Lotus className="nav__drawer-lotus" />
      </div>
    </header>
  );
}

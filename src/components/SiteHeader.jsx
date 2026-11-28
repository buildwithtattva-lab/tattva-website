import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import TattvaMark from './TattvaMark';
import { upcomingEvents } from '../content/events';

const nav = [
  { to: '/events', label: 'Events' },
  { to: '/about', label: 'About' },
  { to: '/schools', label: 'For schools' },
  { to: '/contact', label: 'Contact' }
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const news = pathname === '/' ? upcomingEvents().map((e) => `${e.title}: ${e.when}. ${e.news || 'Registration open'}`) : [];
  const hasTicker = news.length > 0;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle('has-ticker', hasTicker);
  }, [hasTicker]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="site-header">
        {hasTicker && (
          <Link className="ticker" to="/events" aria-label={news.join(' · ')}>
            <span className="ticker__track" aria-hidden="true">
              {[0, 1].map((copy) => (
                <span className="ticker__group" key={copy}>
                  {[...news, ...news].map((line, i) => <span key={i}>{line}<TattvaMark /></span>)}
                </span>
              ))}
            </span>
          </Link>
        )}
        <div className="wrap site-header__bar">
          <a className="skip-link" href="#main">Skip to content</a>
          <Link className="logo" to="/"><TattvaMark />tattva.ai</Link>
          <nav className="site-nav" aria-label="Main">
            {nav.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
          </nav>
          <Link className="btn btn--primary" to="/events">Register for an event</Link>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-sheet"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M4 4l10 10M14 4 4 14" /> : <path d="M2 6h14M2 12h14" />}
            </svg>
          </button>
        </div>
      </header>
      <div id="mobile-sheet" className={`mobile-sheet${open ? ' is-open' : ''}`} aria-hidden={!open}>
        {nav.map((item) => <NavLink key={item.to} to={item.to} tabIndex={open ? 0 : -1}>{item.label}</NavLink>)}
        <Link className="btn btn--primary" to="/events" tabIndex={open ? 0 : -1}>Register for an event</Link>
      </div>
    </>
  );
}

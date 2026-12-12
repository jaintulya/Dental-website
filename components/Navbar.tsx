'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/data/site';
import { useClinic } from './ClinicProvider';

export function Navbar() {
  const { isMenuOpen, setMenuOpen, menuToggleRef, selectBookingServiceAndScroll } =
    useClinic();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      setScrolled(window.scrollY > 40);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navClasses = [
    'top',
    scrolled ? 'sc' : '',
    isMenuOpen ? 'menu-on' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header>
      <nav className={navClasses} aria-label="Primary navigation">
        <a
          className="brand"
          href="#top"
          aria-label={`${siteConfig.clinic.name}, home`}
          tabIndex={isMenuOpen ? -1 : undefined}
          aria-hidden={isMenuOpen || undefined}
        >
          <i aria-hidden="true">{siteConfig.clinic.shortMark}</i>
          <span>
            <b>{siteConfig.clinic.wordmarkTop}</b>
            <small>{siteConfig.clinic.wordmarkSub}</small>
          </span>
        </a>

        <div
          className="links"
          aria-label="Main sections"
          aria-hidden={isMenuOpen || undefined}
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={isMenuOpen ? -1 : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="nr">
          <a
            className="btn rose ncta"
            href="#book"
            tabIndex={isMenuOpen ? -1 : undefined}
            aria-hidden={isMenuOpen || undefined}
            onClick={(e) => {
              e.preventDefault();
              selectBookingServiceAndScroll('Free check-up');
            }}
          >
            Book a visit
          </a>

          <button
            ref={menuToggleRef}
            id="menu-toggle"
            className="mt"
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="crack-menu"
            onClick={() => setMenuOpen(!isMenuOpen)}
          >
            <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
            <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
              <path
                className="o"
                d="M20 7.5C12.2 7.5 6.8 14.1 7.1 22.2C7.4 30.1 12.1 34.9 14.2 42.8L17.8 54C18.9 57.6 21.2 59 24 57.4C27.1 55.6 28.2 48.1 32 48.1C35.8 48.1 36.9 55.6 40 57.4C42.8 59 45.1 57.6 46.2 54L49.8 42.8C51.9 34.9 56.6 30.1 56.9 22.2C57.2 14.1 51.8 7.5 44 7.5C39.3 7.5 35.7 10.7 32 10.7C28.3 10.7 24.7 7.5 20 7.5Z"
              />
              <path
                className="k"
                pathLength={100}
                d="M32 11 L27 23 L36 31 L28 41 L33 52"
              />
              <path
                className="s"
                d="M50.400 13.200L51.500 16.100L54.400 17.200L51.500 18.300L50.400 21.200L49.300 18.300L46.400 17.200L49.300 16.100Z"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}

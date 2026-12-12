'use client';

import React, { useEffect, useRef } from 'react';
import { siteConfig } from '@/data/site';
import { useClinic } from './ClinicProvider';

export function CrackMenu() {
  const {
    isMenuOpen,
    closeMenu,
    menuToggleRef,
    selectBookingServiceAndScroll,
  } = useClinic();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  // Move focus into the menu when opened; trap Tab/Shift+Tab and handle Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 60);

    const getFocusableElements = (): HTMLElement[] => {
      const overlay = overlayRef.current;
      const innerFocusable = overlay
        ? Array.from(
            overlay.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];
      const toggle = menuToggleRef.current;
      return toggle ? [toggle, ...innerFocusable] : innerFocusable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu({ restoreFocus: true });
        return;
      }

      if (e.key !== 'Tab') return;

      const focusables = getFocusableElements();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !focusables.includes(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !focusables.includes(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen, closeMenu, menuToggleRef]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isBook = false,
  ) => {
    e.preventDefault();
    closeMenu({ restoreFocus: false });

    const targetId = href.replace(/^#/, '');
    if (isBook) {
      selectBookingServiceAndScroll('Free check-up');
      return;
    }

    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    });
  };

  return (
    <div
      ref={overlayRef}
      id="crack-menu"
      className={`mo${isMenuOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!isMenuOpen}
      inert={!isMenuOpen ? true : undefined}
    >
      <div className="in">
        <nav aria-label="Menu">
          {siteConfig.navLinks.map((link, idx) => (
            <a
              key={link.href}
              ref={idx === 0 ? firstLinkRef : undefined}
              className="l"
              style={{ '--d': idx } as React.CSSProperties}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              <span>{link.num}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ft">
          <p>
            {siteConfig.clinic.hoursShort} · {siteConfig.clinic.locality}
          </p>
          <b>
            <a href={siteConfig.contact.phoneHref}>
              {siteConfig.contact.phoneDisplay}
            </a>
          </b>
          <a
            className="btn rose"
            href="#book"
            onClick={(e) => handleNavClick(e, '#book', true)}
          >
            {siteConfig.hero.primaryCta}
          </a>
        </div>
      </div>

      <div className="half a" aria-hidden="true">
        <i />
      </div>
      <div className="half b" aria-hidden="true">
        <i />
      </div>
    </div>
  );
}

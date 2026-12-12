'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { getWhatsAppHref } from '@/lib/whatsapp';
import { useClinic } from './ClinicProvider';

export function FloatingContact() {
  const { isMenuOpen } = useClinic();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mainButtonRef = useRef<HTMLButtonElement | null>(null);

  const visibleOpen = isOpen && !isMenuOpen;

  // Close when the crack menu opens
  useEffect(() => {
    if (isMenuOpen && isOpen) {
      const id = requestAnimationFrame(() => setIsOpen(false));
      return () => cancelAnimationFrame(id);
    }
  }, [isMenuOpen, isOpen]);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!visibleOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        mainButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [visibleOpen]);

  return (
    <div
      ref={containerRef}
      className={`fab-wrap${isMenuOpen ? ' fab-hidden' : ''}`}
      aria-hidden={isMenuOpen || undefined}
      inert={isMenuOpen ? true : undefined}
    >
      <div
        id="floating-contact-actions"
        className={`fab-actions${visibleOpen ? ' open' : ''}`}
        role="group"
        aria-label="Quick contact options"
        aria-hidden={!visibleOpen}
      >
        <a
          href={siteConfig.contact.phoneHref}
          className="fab-action call"
          aria-label={`Call ${siteConfig.clinic.name}`}
          tabIndex={visibleOpen ? 0 : -1}
          onClick={() => setIsOpen(false)}
        >
          <Phone size={18} strokeWidth={2} aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="fab-action whatsapp"
          aria-label={`WhatsApp ${siteConfig.clinic.name}`}
          tabIndex={visibleOpen ? 0 : -1}
          onClick={() => setIsOpen(false)}
        >
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      <button
        ref={mainButtonRef}
        type="button"
        className="fab-main"
        aria-expanded={visibleOpen}
        aria-controls="floating-contact-actions"
        aria-label={
          visibleOpen
            ? 'Close quick contact menu'
            : 'Open quick contact options'
        }
        tabIndex={isMenuOpen ? -1 : 0}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {visibleOpen ? (
          <X size={22} strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

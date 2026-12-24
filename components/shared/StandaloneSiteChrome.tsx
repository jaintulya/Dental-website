'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface SiteChromeConfig {
  favicon: string;
  themeColor: string;
  selectionBg: string;
  selectionFg: string;
  scrollTrack: string;
  scrollThumb: string;
}

const HUB_CHROME: SiteChromeConfig = {
  favicon: '/favicons/hub.svg',
  themeColor: '#102CF5',
  selectionBg: '#D4FF2A',
  selectionFg: '#0B0D14',
  scrollTrack: '#F5F3EC',
  scrollThumb: '#102CF5',
};

const SITE_CHROME_MAP: Record<string, SiteChromeConfig> = {
  '/dentist': {
    favicon: '/favicons/dentist.svg',
    themeColor: '#0B4A3E',
    selectionBg: '#FF6F59',
    selectionFg: '#FFFFFF',
    scrollTrack: '#DDF7EF',
    scrollThumb: '#0B4A3E',
  },
  '/gym': {
    favicon: '/favicons/gym.svg',
    themeColor: '#0A0B0E',
    selectionBg: '#C8FF00',
    selectionFg: '#0A0B0E',
    scrollTrack: '#0A0B0E',
    scrollThumb: '#3C4048',
  },
  '/salon': {
    favicon: '/favicons/salon.svg',
    themeColor: '#D92B4B',
    selectionBg: '#D92B4B',
    selectionFg: '#FFF2EE',
    scrollTrack: '#FFF2EE',
    scrollThumb: '#260D16',
  },
  '/restaurant': {
    favicon: '/favicons/restaurant.svg',
    themeColor: '#2A0B0E',
    selectionBg: '#F4A623',
    selectionFg: '#1B0709',
    scrollTrack: '#1B0709',
    scrollThumb: '#6B3B2A',
  },
  '/real-estate': {
    favicon: '/favicons/real-estate.svg',
    themeColor: '#0B1220',
    selectionBg: '#D95F38',
    selectionFg: '#FFFFFF',
    scrollTrack: '#0B1220',
    scrollThumb: '#2E405B',
  },
  '/interior-design': {
    favicon: '/favicons/interior-design.svg',
    themeColor: '#1E40AF',
    selectionBg: '#1E40AF',
    selectionFg: '#F4EFE7',
    scrollTrack: '#F4EFE7',
    scrollThumb: '#8F8275',
  },
  '/hotel-resort': {
    favicon: '/favicons/hotel-resort.svg',
    themeColor: '#0A4F5A',
    selectionBg: '#F09A1A',
    selectionFg: '#06282E',
    scrollTrack: '#06282E',
    scrollThumb: '#2C5F66',
  },
  '/coaching': {
    favicon: '/favicons/coaching.svg',
    themeColor: '#1A237E',
    selectionBg: '#FF4F2B',
    selectionFg: '#FFFFFF',
    scrollTrack: '#F7F9FF',
    scrollThumb: '#1A237E',
  },
  '/car-detailing': {
    favicon: '/favicons/car-detailing.svg',
    themeColor: '#07090D',
    selectionBg: '#00E5FF',
    selectionFg: '#07090D',
    scrollTrack: '#07090D',
    scrollThumb: '#3A404B',
  },
  '/spa': {
    favicon: '/favicons/spa.svg',
    themeColor: '#1E4D3B',
    selectionBg: '#B97447',
    selectionFg: '#F9F3EB',
    scrollTrack: '#EFE5D8',
    scrollThumb: '#4F665C',
  },
  '/hostel-pg': {
    favicon: '/favicons/hostel-pg.svg',
    themeColor: '#FFC928',
    selectionBg: '#1D4ED8',
    selectionFg: '#FFFFFF',
    scrollTrack: '#FAF8F2',
    scrollThumb: '#111318',
  },
  '/event-planner': {
    favicon: '/favicons/event-planner.svg',
    themeColor: '#6E1437',
    selectionBg: '#E8B249',
    selectionFg: '#180810',
    scrollTrack: '#180810',
    scrollThumb: '#7A2A48',
  },
};

function resolveChrome(pathname: string): SiteChromeConfig {
  const seg = '/' + (pathname.split('/').filter(Boolean)[0] || '');
  return SITE_CHROME_MAP[seg] || HUB_CHROME;
}

export function StandaloneSiteChrome() {
  const pathname = usePathname() || '/';
  const prevPathRef = useRef<string>(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const cfg = resolveChrome(pathname);

    // 1. Update CSS custom properties for ::selection and themed scrollbar
    const root = document.documentElement;
    root.style.setProperty('--site-selection-bg', cfg.selectionBg);
    root.style.setProperty('--site-selection-fg', cfg.selectionFg);
    root.style.setProperty('--site-scroll-track', cfg.scrollTrack);
    root.style.setProperty('--site-scroll-thumb', cfg.scrollThumb);

    // 2. Sync <link rel="icon"> immediately on SPA route transitions
    const existingIcons = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="icon"], link[rel="shortcut icon"]',
    );
    if (existingIcons.length === 0) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = cfg.favicon;
      document.head.appendChild(link);
    } else {
      existingIcons.forEach((link) => {
        link.type = 'image/svg+xml';
        link.href = cfg.favicon;
      });
    }

    // 3. Sync <meta name="theme-color">
    let themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!themeMeta) {
      themeMeta = document.createElement('meta');
      themeMeta.name = 'theme-color';
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = cfg.themeColor;

    // 4. Scroll to top on forward route transitions (let browser handle Back/Forward or hash jumps)
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (!isPopStateRef.current && !window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      isPopStateRef.current = false;
    }
  }, [pathname]);

  return null;
}

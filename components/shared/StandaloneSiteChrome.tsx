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
  themeColor: '#0E24F2',
  selectionBg: '#D4FF2A',
  selectionFg: '#08090E',
  scrollTrack: '#FAFAFA',
  scrollThumb: '#0E24F2',
};

const SITE_CHROME_MAP: Record<string, SiteChromeConfig> = {
  '/dentist': {
    favicon: '/favicons/dentist.svg',
    themeColor: '#00897B',
    selectionBg: '#FF5A4E',
    selectionFg: '#FFFFFF',
    scrollTrack: '#EAF9F6',
    scrollThumb: '#00897B',
  },
  '/gym': {
    favicon: '/favicons/gym.svg',
    themeColor: '#07080B',
    selectionBg: '#C8FF00',
    selectionFg: '#07080B',
    scrollTrack: '#07080B',
    scrollThumb: '#3C4048',
  },
  '/salon': {
    favicon: '/favicons/salon.svg',
    themeColor: '#F0185B',
    selectionBg: '#F0185B',
    selectionFg: '#FFFFFF',
    scrollTrack: '#FFFFFF',
    scrollThumb: '#0B0B0D',
  },
  '/restaurant': {
    favicon: '/favicons/restaurant.svg',
    themeColor: '#0E0E10',
    selectionBg: '#FF9E00',
    selectionFg: '#0E0E10',
    scrollTrack: '#0E0E10',
    scrollThumb: '#FF9E00',
  },
  '/real-estate': {
    favicon: '/favicons/real-estate.svg',
    themeColor: '#091326',
    selectionBg: '#FF8A00',
    selectionFg: '#091326',
    scrollTrack: '#091326',
    scrollThumb: '#2563EB',
  },
  '/interior-design': {
    favicon: '/favicons/interior-design.svg',
    themeColor: '#1A45E8',
    selectionBg: '#1A45E8',
    selectionFg: '#FFFFFF',
    scrollTrack: '#F8F7F3',
    scrollThumb: '#1A45E8',
  },
  '/hotel-resort': {
    favicon: '/favicons/hotel-resort.svg',
    themeColor: '#0A5C6B',
    selectionBg: '#F5A623',
    selectionFg: '#061822',
    scrollTrack: '#061822',
    scrollThumb: '#0A5C6B',
  },
  '/coaching': {
    favicon: '/favicons/coaching.svg',
    themeColor: '#1D2BFF',
    selectionBg: '#FF3D1F',
    selectionFg: '#FFFFFF',
    scrollTrack: '#FFFFFF',
    scrollThumb: '#1D2BFF',
  },
  '/car-detailing': {
    favicon: '/favicons/car-detailing.svg',
    themeColor: '#05070B',
    selectionBg: '#00E5FF',
    selectionFg: '#05070B',
    scrollTrack: '#05070B',
    scrollThumb: '#00E5FF',
  },
  '/spa': {
    favicon: '/favicons/spa.svg',
    themeColor: '#0E5A42',
    selectionBg: '#1F8A7E',
    selectionFg: '#FFFFFF',
    scrollTrack: '#F7FAF8',
    scrollThumb: '#0E5A42',
  },
  '/hostel-pg': {
    favicon: '/favicons/hostel-pg.svg',
    themeColor: '#FFE000',
    selectionBg: '#1545F5',
    selectionFg: '#FFFFFF',
    scrollTrack: '#FFFEFA',
    scrollThumb: '#0D0E12',
  },
  '/event-planner': {
    favicon: '/favicons/event-planner.svg',
    themeColor: '#C9184A',
    selectionBg: '#EAB308',
    selectionFg: '#12060E',
    scrollTrack: '#12060E',
    scrollThumb: '#C9184A',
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
    const root = document.documentElement;
    root.style.setProperty('--site-selection-bg', cfg.selectionBg);
    root.style.setProperty('--site-selection-fg', cfg.selectionFg);
    root.style.setProperty('--site-scroll-track', cfg.scrollTrack);
    root.style.setProperty('--site-scroll-thumb', cfg.scrollThumb);

    const existingIcons = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="shortcut icon"]');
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

    let themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!themeMeta) {
      themeMeta = document.createElement('meta');
      themeMeta.name = 'theme-color';
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = cfg.themeColor;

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

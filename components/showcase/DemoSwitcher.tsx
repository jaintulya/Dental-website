'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Armchair,
  BedDouble,
  Building2,
  Car,
  ChevronUp,
  Dumbbell,
  EyeOff,
  Flower2,
  GraduationCap,
  Hotel,
  LayoutGrid,
  MessageCircle,
  PartyPopper,
  Scissors,
  Smile,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { DiscussWebsiteModal } from '@/components/showcase/DiscussWebsiteModal';

const BUSINESS_ICONS: Record<string, typeof LayoutGrid> = {
  dentist: Smile,
  gym: Dumbbell,
  salon: Scissors,
  restaurant: UtensilsCrossed,
  'real-estate': Building2,
  'interior-design': Armchair,
  'hotel-resort': Hotel,
  coaching: GraduationCap,
  'car-detailing': Car,
  spa: Flower2,
  'hostel-pg': BedDouble,
  'event-planner': PartyPopper,
};

const SWITCHER_STORAGE_KEY = 'demo_switcher_minimized';
const SWITCHER_STORAGE_EVENT = 'demo_switcher_minimized_change';

function subscribeMinimized(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(SWITCHER_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SWITCHER_STORAGE_EVENT, callback);
  };
}

function getMinimizedSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(SWITCHER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function DemoSwitcher() {
  const pathname = usePathname() || '/';
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const isMinimized = useSyncExternalStore(
    subscribeMinimized,
    getMinimizedSnapshot,
    () => false,
  );
  const [discussOpen, setDiscussOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const setMinimizedPersisted = (value: boolean) => {
    try {
      window.sessionStorage.setItem(SWITCHER_STORAGE_KEY, value ? '1' : '0');
      window.dispatchEvent(new Event(SWITCHER_STORAGE_EVENT));
    } catch {
      // ignore storage quota / privacy mode errors
    }
  };

  const isOpen = openPathname === pathname;
  const closeMenu = () => setOpenPathname(null);
  const toggleMenu = () =>
    setOpenPathname((prev) => (prev === pathname ? null : pathname));

  const activeBusiness = SHOWCASE_BUSINESSES.find(
    (b) => pathname === b.route || pathname.startsWith(`${b.route}/`),
  );

  const ActiveIcon = activeBusiness
    ? BUSINESS_ICONS[activeBusiness.id] || LayoutGrid
    : LayoutGrid;

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setOpenPathname(null);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpenPathname(null);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const positionClasses = 'fixed right-3 bottom-3 md:right-4 md:bottom-4 z-[95]';

  if (isMinimized) {
    return (
      <>
        <div
          className={`${positionClasses} flex items-center`}
        >
          <button
            type="button"
            onClick={() => setMinimizedPersisted(false)}
            aria-label="Open website switcher"
            className="flex h-10 items-center gap-2 rounded-full border border-zinc-300 bg-white/95 px-3.5 text-xs font-semibold text-zinc-900 shadow-lg backdrop-blur-md transition hover:border-zinc-900 hover:bg-white cursor-pointer"
          >
            <LayoutGrid size={14} className="text-[#7A512E]" aria-hidden="true" />
            <span>Samples</span>
          </button>
        </div>
        <DiscussWebsiteModal
          open={discussOpen}
          onClose={() => setDiscussOpen(false)}
          defaultCategoryId={activeBusiness?.id}
        />
      </>
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        className={`${positionClasses} flex flex-col items-end gap-2 font-sans`}
      >
        {isOpen ? (
          <div
            id="demo-switcher-panel"
            role="dialog"
            aria-label="Switch website sample"
            className="w-[min(315px,calc(100vw-28px))] overflow-hidden rounded-2xl border border-zinc-200 bg-white/98 text-zinc-900 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <LayoutGrid size={15} className="text-[#7A512E]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-zinc-800">
                  Switch Website
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    setMinimizedPersisted(true);
                  }}
                  aria-label="Minimize switcher"
                  title="Minimize switcher"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
                >
                  <EyeOff size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close switcher menu"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="max-h-[min(56vh,360px)] overflow-y-auto p-1.5">
              <Link
                href="/"
                onClick={closeMenu}
                className={`mb-1 flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  pathname === '/'
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-800 hover:bg-zinc-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <LayoutGrid size={14} aria-hidden="true" />
                  <span>See All Website Samples</span>
                </span>
                <span className="text-[10px] opacity-65">Home</span>
              </Link>

              <div className="my-1.5 h-px bg-zinc-100" />

              <ul className="space-y-0.5">
                {SHOWCASE_BUSINESSES.map((biz) => {
                  const isActive = activeBusiness?.id === biz.id;
                  const Icon = BUSINESS_ICONS[biz.id] || LayoutGrid;
                  return (
                    <li key={biz.id}>
                      <Link
                        href={biz.route}
                        onClick={closeMenu}
                        className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-xs transition cursor-pointer ${
                          isActive
                            ? 'bg-zinc-100 font-semibold text-zinc-950 ring-1 ring-zinc-300'
                            : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                            style={{ backgroundColor: biz.palette.accent }}
                            aria-hidden="true"
                          >
                            <Icon size={12} />
                          </span>
                          <span className="tabular-nums text-[10px] font-semibold text-zinc-500">
                            {biz.number}
                          </span>
                          <span className="truncate">{biz.simpleTitle}</span>
                        </span>
                        <span className="ml-2 shrink-0 text-[10px] font-medium text-zinc-500">
                          {isActive ? 'Viewing' : 'Open'}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {pathname !== '/' ? (
              <div className="border-t border-zinc-200 bg-zinc-50 px-3 py-2">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    setDiscussOpen(true);
                  }}
                  className="flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#7A512E] cursor-pointer"
                >
                  <MessageCircle size={13} aria-hidden="true" />
                  <span>Discuss About Website</span>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="flex items-center gap-1 rounded-full border border-zinc-300/90 bg-white/95 p-1 text-zinc-900 shadow-lg backdrop-blur-md">
          <button
            ref={triggerRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="demo-switcher-panel"
            aria-label="Open 12-website demo switcher"
            className="flex min-h-[36px] items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold text-zinc-900 transition hover:bg-zinc-100 cursor-pointer"
          >
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
              style={{
                backgroundColor: activeBusiness
                  ? activeBusiness.palette.accent
                  : '#18181B',
              }}
              aria-hidden="true"
            >
              <ActiveIcon size={12} />
            </span>
            <span className="hidden max-w-[165px] truncate sm:inline">
              {activeBusiness
                ? `${activeBusiness.number} · ${activeBusiness.simpleTitle}`
                : 'Website Samples'}
            </span>
            <ChevronUp
              size={14}
              className={`text-zinc-500 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {pathname !== '/' ? (
            <Link
              href="/"
              aria-label="Return to website samples"
              title="See all website samples"
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
            >
              <LayoutGrid size={14} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>

      <DiscussWebsiteModal
        open={discussOpen}
        onClose={() => setDiscussOpen(false)}
        defaultCategoryId={activeBusiness?.id}
      />
    </>
  );
}

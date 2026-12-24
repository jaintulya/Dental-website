'use client';

import { useRef, useState } from 'react';
import {
  Armchair,
  BedDouble,
  Briefcase,
  Building2,
  Car,
  Check,
  Dumbbell,
  Flower2,
  GraduationCap,
  Hotel,
  MessageCircle,
  PartyPopper,
  Scissors,
  Smile,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { AGENCY_BRAND } from '@/data/ecosystem';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import { useModalFocus } from '@/lib/use-modal-focus';

export const DISCUSS_CATEGORIES = [
  { id: 'dentist', label: 'Dental Clinic Website', icon: Smile },
  { id: 'gym', label: 'Gym / Fitness Website', icon: Dumbbell },
  { id: 'salon', label: 'Salon / Beauty Website', icon: Scissors },
  { id: 'restaurant', label: 'Restaurant / Cafe Website', icon: UtensilsCrossed },
  { id: 'real-estate', label: 'Real Estate Website', icon: Building2 },
  { id: 'interior-design', label: 'Interior Design Website', icon: Armchair },
  { id: 'hotel-resort', label: 'Hotel / Resort Website', icon: Hotel },
  { id: 'coaching', label: 'Coaching / Institute Website', icon: GraduationCap },
  { id: 'car-detailing', label: 'Car Detailing Website', icon: Car },
  { id: 'spa', label: 'Spa / Wellness Website', icon: Flower2 },
  { id: 'hostel-pg', label: 'Hostel / PG Website', icon: BedDouble },
  { id: 'event-planner', label: 'Event Planner Website', icon: PartyPopper },
  { id: 'other', label: 'Other Business Website', icon: Briefcase },
] as const;

interface DiscussWebsiteModalProps {
  open: boolean;
  onClose: () => void;
  defaultCategoryId?: string;
}

export function DiscussWebsiteModal({
  open,
  onClose,
  defaultCategoryId,
}: DiscussWebsiteModalProps) {
  const matchedDefault = DISCUSS_CATEGORIES.some((c) => c.id === defaultCategoryId)
    ? (defaultCategoryId as string)
    : 'dentist';

  const [selectionOverride, setSelectionOverride] = useState<{
    base: string;
    id: string;
  } | null>(null);
  const selectedId =
    selectionOverride && selectionOverride.base === matchedDefault
      ? selectionOverride.id
      : matchedDefault;
  const setSelectedId = (id: string) =>
    setSelectionOverride({ base: matchedDefault, id });

  const [businessName, setBusinessName] = useState('');
  const [customBusinessType, setCustomBusinessType] = useState('');
  const [note, setNote] = useState('');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useModalFocus(open, dialogRef, triggerRef, onClose);

  if (!open) return null;

  const chosen =
    DISCUSS_CATEGORIES.find((c) => c.id === selectedId) || DISCUSS_CATEGORIES[0];

  const resolvedBusiness =
    selectedId === 'other'
      ? customBusinessType.trim() || 'my business'
      : chosen.label;

  const messageParts = [
    `Hi! I viewed your website samples and want to discuss building a ${resolvedBusiness}.`,
    businessName.trim() ? `Business / Brand Name: ${businessName.trim()}.` : '',
    note.trim() ? `Requirement: ${note.trim()}.` : '',
    'Please share details and pricing.',
  ]
    .filter(Boolean)
    .join(' ');

  const whatsappHref = buildWhatsAppLink(
    AGENCY_BRAND.whatsappNumber,
    messageParts,
  );

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discuss-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-zinc-200 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#7A512E] uppercase">
              Discuss About Website
            </p>
            <h2
              id="discuss-modal-title"
              className="mt-0.5 font-[family-name:var(--font-showcase-serif)] text-2xl text-zinc-950"
            >
              Which business is your website for?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close website enquiry dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <div>
            <p className="mb-2.5 text-xs font-semibold text-zinc-700">
              Select your business category
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {DISCUSS_CATEGORIES.map((item) => {
                const Icon = item.icon;
                const active = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400 hover:bg-white'
                    }`}
                  >
                    <Icon
                      size={14}
                      className={active ? 'shrink-0 text-amber-300' : 'shrink-0 text-[#7A512E]'}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label.replace(' Website', '')}</span>
                    {active ? <Check size={12} className="ml-auto shrink-0" /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedId === 'other' ? (
            <div>
              <label
                htmlFor="discuss-custom-biz"
                className="mb-1.5 block text-xs font-semibold text-zinc-700"
              >
                Enter your business category
              </label>
              <input
                id="discuss-custom-biz"
                type="text"
                value={customBusinessType}
                onChange={(e) => setCustomBusinessType(e.target.value)}
                placeholder="e.g. Architecture Firm, Boutique Clothing, Logistics"
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              />
            </div>
          ) : null}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="discuss-brand-name"
                className="mb-1.5 block text-xs font-semibold text-zinc-700"
              >
                Your Business Name (optional)
              </label>
              <input
                id="discuss-brand-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Smile Care / Metro Gym"
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="discuss-note"
                className="mb-1.5 block text-xs font-semibold text-zinc-700"
              >
                Need anything specific? (optional)
              </label>
              <input
                id="discuss-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Booking form, photo gallery"
                className="w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-[#FAF8F5] p-3.5">
            <p className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
              Custom WhatsApp Message Preview
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-700">
              “{messageParts}”
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            Cancel
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-emerald-700 px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-800 cursor-pointer"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

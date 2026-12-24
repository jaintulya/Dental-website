'use client';

import { useState, type FormEvent } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { HOSTEL_DATA, type WingKey } from '@/data/hostel-pg';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface VisitBookingFormProps {
  defaultRoomSlug?: string;
  compact?: boolean;
}

interface FormErrors {
  visitorName?: string;
  phone?: string;
  college?: string;
  visitDate?: string;
}

const VISIT_SLOTS = [
  '10:00 AM – 12:00 PM (Morning)',
  '12:30 PM – 2:30 PM (Taste Lunch with Warden)',
  '4:00 PM – 6:30 PM (Evening Courtyard Tour)',
  '6:30 PM – 8:00 PM (Dinner Inspection)',
];

function createDeterministicPassId(name: string, phone: string): string {
  const cleanPhone = phone.replace(/\D/g, '').slice(-4) || '2401';
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 2) || 'AV';
  return `A24-${initials}-${cleanPhone}`;
}

export function VisitBookingForm({
  defaultRoomSlug,
  compact = false,
}: VisitBookingFormProps) {
  const initialRoom =
    HOSTEL_DATA.rooms.find((r) => r.slug === defaultRoomSlug)?.name ??
    HOSTEL_DATA.rooms[1].name;

  const [visitorRole, setVisitorRole] = useState<'Parent' | 'Student'>('Parent');
  const [visitorName, setVisitorName] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [wing, setWing] = useState<WingKey>('boys');
  const [roomPreference, setRoomPreference] = useState(initialRoom);
  const [visitMode, setVisitMode] = useState<'In-Person Tour' | 'Live WhatsApp Video Tour'>(
    'In-Person Tour',
  );
  const [visitDate, setVisitDate] = useState('2026-07-15');
  const [visitSlot, setVisitSlot] = useState(VISIT_SLOTS[1]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPassId, setSubmittedPassId] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (visitorName.trim().length < 2) {
      nextErrors.visitorName = 'Please enter the parent or student name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (college.trim().length < 2) {
      nextErrors.college = 'Please mention college or coaching institute (Sample District).';
    }
    if (!visitDate) {
      nextErrors.visitDate = 'Please select a preferred visit date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedPassId(createDeterministicPassId(visitorName, phone));
  };

  const wingLabel = HOSTEL_DATA.wings[wing].label;
  const whatsappMessage = `Namaste Kamra 22 Desk (Pass ${submittedPassId ?? 'NEW'}), I am ${visitorName || 'a parent/student'} (${visitorRole}). I would like to confirm a ${visitMode} for ${wingLabel} — ${roomPreference} on ${visitDate} (${visitSlot}). College/Institute: ${college || 'Sample District'}. Contact: ${phone || 'Provided on call'}.`;
  const whatsappHref = buildWhatsAppLink(HOSTEL_DATA.brand.whatsappNumber, whatsappMessage);

  if (submittedPassId) {
    return (
      <div className="rounded-2xl border border-[#0C6158] bg-white p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2F0] px-3 py-1 text-xs font-bold text-[#0C6158]">
            <CheckCircle2 size={14} aria-hidden="true" />
            Visit Pass Confirmed
          </span>
          <span className="font-[family-name:var(--font-hostel-display)] text-xs font-extrabold tracking-wider text-[#9A4A06] tabular-nums">
            PASS #{submittedPassId}
          </span>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-hostel-display)] text-2xl font-extrabold text-[#171A19]">
          We look forward to hosting you, {visitorName}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525856]">
          Resident Warden <strong className="text-[#171A19]">Mrs. Sunita Chouhan</strong> or
          Facility Manager <strong className="text-[#171A19]">Rohit Malviya</strong> will show you
          the available rooms, biometric gate, and dining lounge.
        </p>

        <dl className="mt-5 divide-y divide-[#EAE5DA] rounded-xl border border-[#DED8CC] bg-[#F4F1EA] px-4 text-xs sm:text-sm">
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="text-[#525856]">Wing &amp; Room</dt>
            <dd className="text-right font-bold text-[#171A19]">
              {wingLabel} · {roomPreference}
            </dd>
          </div>
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="text-[#525856]">Mode &amp; Date</dt>
            <dd className="text-right font-bold text-[#171A19] tabular-nums">
              {visitMode} · {visitDate}
            </dd>
          </div>
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="text-[#525856]">Time Slot</dt>
            <dd className="text-right font-bold text-[#171A19]">{visitSlot}</dd>
          </div>
          <div className="flex justify-between gap-3 py-2.5">
            <dt className="text-[#525856]">Address</dt>
            <dd className="text-right font-semibold text-[#171A19]">
              House 24, Old Mill Lane, Sector C, Sample District
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0C6158] px-4 text-sm font-bold text-white transition-colors hover:bg-[#094D46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] focus-visible:ring-offset-2"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Send Pass on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedPassId(null)}
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DED8CC] bg-[#F4F1EA] px-4 text-sm font-semibold text-[#171A19] hover:border-[#0C6158] hover:text-[#0C6158]"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#DED8CC] bg-white p-5 sm:p-7"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#0C6158] uppercase">
          <CalendarCheck size={14} aria-hidden="true" />
          Zero-Pressure Property Tour
        </span>
        <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#9A4A06]">
          Instant Visit Pass
        </span>
      </div>

      <h3
        className={`mt-2 font-[family-name:var(--font-hostel-display)] font-extrabold tracking-[-0.02em] text-[#171A19] ${
          compact ? 'text-xl' : 'text-2xl'
        }`}
      >
        Schedule Parent or Student Visit
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#525856]">
        Inspect rooms, test the 200 Mbps Wi-Fi, meet Mrs. Sunita Chouhan, and taste a meal in the
        dining lounge before deciding.
      </p>

      {/* Role + Visit Mode */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <span className="block text-xs font-bold text-[#171A19]">Booking As</span>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F1EA] p-1">
            {(['Parent', 'Student'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setVisitorRole(role)}
                aria-pressed={visitorRole === role}
                className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
                  visitorRole === role
                    ? 'bg-[#0C6158] text-white'
                    : 'text-[#171A19] hover:bg-white'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-bold text-[#171A19]">Visit Mode</span>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F1EA] p-1">
            {(['In-Person Tour', 'Live WhatsApp Video Tour'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setVisitMode(mode)}
                aria-pressed={visitMode === mode}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg px-2 text-xs font-bold transition-colors ${
                  visitMode === mode
                    ? 'bg-[#0C6158] text-white'
                    : 'text-[#171A19] hover:bg-white'
                }`}
              >
                {mode === 'Live WhatsApp Video Tour' && <Video size={12} aria-hidden="true" />}
                <span>{mode === 'In-Person Tour' ? 'In-Person' : 'Video Tour'}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Name & Phone */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hostel-visitor-name" className="block text-xs font-bold text-[#171A19]">
            Full Name <span className="text-[#9A4A06]">*</span>
          </label>
          <input
            id="hostel-visitor-name"
            type="text"
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
            placeholder="e.g. Rajesh Verma / Ananya Verma"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm text-[#171A19] placeholder:text-[#525856]/70 focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
            aria-invalid={Boolean(errors.visitorName)}
          />
          {errors.visitorName && (
            <p className="mt-1 text-xs font-semibold text-[#9A4A06]" role="alert">
              {errors.visitorName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="hostel-visitor-phone" className="block text-xs font-bold text-[#171A19]">
            Mobile / WhatsApp Number <span className="text-[#9A4A06]">*</span>
          </label>
          <input
            id="hostel-visitor-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm text-[#171A19] placeholder:text-[#525856]/70 focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-semibold text-[#9A4A06]" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* College & Wing */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hostel-college" className="block text-xs font-bold text-[#171A19]">
            College / Coaching Institute <span className="text-[#9A4A06]">*</span>
          </label>
          <input
            id="hostel-college"
            type="text"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            placeholder="Engineering College / Tech Park / Study District"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm text-[#171A19] placeholder:text-[#525856]/70 focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
            aria-invalid={Boolean(errors.college)}
          />
          {errors.college && (
            <p className="mt-1 text-xs font-semibold text-[#9A4A06]" role="alert">
              {errors.college}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="hostel-wing" className="block text-xs font-bold text-[#171A19]">
            Residence Wing
          </label>
          <select
            id="hostel-wing"
            value={wing}
            onChange={(e) => setWing(e.target.value as WingKey)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm font-medium text-[#171A19] focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
          >
            <option value="boys">Boys Wing (Block A · Floors 1–2)</option>
            <option value="girls">Girls Wing (Block B · Floors 3–4)</option>
          </select>
        </div>
      </div>

      {/* Room Preference, Date, Slot */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hostel-room-pref" className="block text-xs font-bold text-[#171A19]">
            Preferred Room Tier
          </label>
          <select
            id="hostel-room-pref"
            value={roomPreference}
            onChange={(e) => setRoomPreference(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm font-medium text-[#171A19] focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
          >
            {HOSTEL_DATA.rooms.map((room) => (
              <option key={room.slug} value={room.name}>
                {room.name} (₹{room.monthlyRentInr.toLocaleString('en-IN')}/mo)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hostel-visit-date" className="block text-xs font-bold text-[#171A19]">
            Preferred Visit Date <span className="text-[#9A4A06]">*</span>
          </label>
          <input
            id="hostel-visit-date"
            type="date"
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm font-medium text-[#171A19] tabular-nums focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
            aria-invalid={Boolean(errors.visitDate)}
          />
          {errors.visitDate && (
            <p className="mt-1 text-xs font-semibold text-[#9A4A06]" role="alert">
              {errors.visitDate}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="hostel-visit-slot" className="block text-xs font-bold text-[#171A19]">
          Preferred Time Slot
        </label>
        <select
          id="hostel-visit-slot"
          value={visitSlot}
          onChange={(e) => setVisitSlot(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DED8CC] bg-[#F4F1EA]/50 px-3.5 text-sm font-medium text-[#171A19] focus:border-[#0C6158] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C6158]/20"
        >
          {VISIT_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0C6158] px-5 text-sm font-bold text-white transition-colors hover:bg-[#094D46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] focus-visible:ring-offset-2"
      >
        <CalendarCheck size={17} aria-hidden="true" />
        <span>Generate Instant Visit Pass</span>
      </button>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE5DA] pt-3.5 text-xs text-[#525856]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-[#0C6158]" aria-hidden="true" />
          Zero brokerage · Zero spam calls
        </span>
        <a
          href={HOSTEL_DATA.brand.phoneHref}
          className="inline-flex items-center gap-1 font-bold text-[#0C6158] hover:underline tabular-nums"
        >
          <Phone size={12} aria-hidden="true" />
          {HOSTEL_DATA.brand.phoneDisplay}
        </a>
      </div>
    </form>
  );
}

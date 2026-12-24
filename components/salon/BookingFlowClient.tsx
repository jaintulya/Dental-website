'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Clock,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  SALON_DATA,
  SALON_SERVICE_CATEGORIES,
  type SalonServiceCategory,
  formatInr,
} from '@/data/salon';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

type BookingStep = 1 | 2 | 3;

interface FormErrors {
  date?: string;
  slot?: string;
  name?: string;
  phone?: string;
}

const ANY_STYLIST_ID = 'any-director';

export function BookingFlowClient() {
  const searchParams = useSearchParams();
  const initialServiceSlug = searchParams.get('service');
  const initialStylistId = searchParams.get('stylist');

  const matchedService = SALON_DATA.services.find((s) => s.slug === initialServiceSlug);
  const matchedStylist = SALON_DATA.stylists.find((st) => st.id === initialStylistId);

  const [step, setStep] = useState<BookingStep>(() => {
    if (matchedService && matchedStylist) return 3;
    if (matchedService) return 2;
    return 1;
  });

  const [categoryFilter, setCategoryFilter] = useState<SalonServiceCategory>(
    matchedService ? matchedService.category : SALON_SERVICE_CATEGORIES[0]
  );
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>(
    matchedService ? matchedService.slug : SALON_DATA.services[0].slug
  );
  const [selectedStylistId, setSelectedStylistId] = useState<string>(
    matchedStylist
      ? matchedStylist.id
      : matchedService
        ? matchedService.leadStylistId
        : SALON_DATA.stylists[0].id
  );
  const [selectedDate, setSelectedDate] = useState<string>(SALON_DATA.bookingDates[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>(SALON_DATA.timeSlots[1]);

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedService = useMemo(
    () =>
      SALON_DATA.services.find((s) => s.slug === selectedServiceSlug) ??
      SALON_DATA.services[0],
    [selectedServiceSlug]
  );

  const selectedStylist = useMemo(
    () => SALON_DATA.stylists.find((st) => st.id === selectedStylistId),
    [selectedStylistId]
  );

  const stylistDisplayName = selectedStylist
    ? `${selectedStylist.name} (${selectedStylist.title})`
    : 'First Available Senior Director';

  const filteredServices = useMemo(
    () => SALON_DATA.services.filter((s) => s.category === categoryFilter),
    [categoryFilter]
  );

  const referenceCode = useMemo(() => {
    const digits = guestPhone.replace(/\D/g, '');
    const tail = digits.slice(-3) || '103';
    return `MC-${SALON_DATA.year}-${selectedService.code}${tail}`;
  }, [guestPhone, selectedService.code]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const cleanPhone = guestPhone.replace(/\D/g, '');

    if (!selectedDate) {
      nextErrors.date = 'Please select a preferred date.';
    }
    if (!selectedSlot) {
      nextErrors.slot = 'Please choose an appointment time slot.';
    }
    if (guestName.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsConfirmed(true);
  };

  const whatsappConfirmLink = buildWhatsAppLink(
    SALON_DATA.whatsappNumber,
    [
      `Hello Kajri Hair House,`,
      `I have reserved a chair via the website.`,
      `Ref: ${referenceCode}`,
      `Guest: ${guestName.trim() || 'Guest'} (${guestPhone.trim()})`,
      `Service: ${selectedService.title} (${formatInr(selectedService.priceInr)}, ${selectedService.duration})`,
      `Stylist: ${stylistDisplayName}`,
      `Date & Time: ${selectedDate} at ${selectedSlot}`,
      guestNotes.trim() ? `Notes: ${guestNotes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  );

  if (isConfirmed) {
    return (
      <div className="max-w-[820px] mx-auto bg-[#FAF5F3] border border-[#1C1518]/20 p-7 sm:p-10 md:p-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1C1518]/15">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#74531B] font-medium inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Chair Reservation Docket Issued
            </p>
            <h2
              className="text-[32px] sm:text-[38px] leading-[1.08] text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              We look forward to welcoming you,{' '}
              <span className="italic font-normal">{guestName.trim()}.</span>
            </h2>
          </div>
          <div className="px-4 py-2.5 bg-[#F2E7E4] border border-[#1C1518]/18 text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#5C5052]">Docket Ref</p>
            <p className="text-[16px] font-medium tabular-nums text-[#74531B]">{referenceCode}</p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[14px]">
          <div className="space-y-1 pb-4 border-b border-[#1C1518]/12">
            <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C5052]">Service Ritual</dt>
            <dd className="text-[16px] font-medium text-[#1C1518]">{selectedService.title}</dd>
            <dd className="text-[13px] tabular-nums text-[#5C5052]">
              {selectedService.duration} · {formatInr(selectedService.priceInr)}
            </dd>
          </div>

          <div className="space-y-1 pb-4 border-b border-[#1C1518]/12">
            <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C5052]">Assigned Director</dt>
            <dd className="text-[16px] font-medium text-[#1C1518]">{stylistDisplayName}</dd>
            <dd className="text-[13px] text-[#5C5052]">Includes 15-min daylight diagnostic</dd>
          </div>

          <div className="space-y-1 pb-4 border-b border-[#1C1518]/12">
            <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C5052]">Date &amp; Chair Slot</dt>
            <dd className="text-[16px] font-medium text-[#1C1518] tabular-nums">
              {selectedDate} · {selectedSlot}
            </dd>
            <dd className="text-[13px] text-[#5C5052]">{SALON_DATA.address}</dd>
          </div>

          <div className="space-y-1 pb-4 border-b border-[#1C1518]/12">
            <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5C5052]">Guest Contact</dt>
            <dd className="text-[16px] font-medium text-[#1C1518] tabular-nums">{guestPhone.trim()}</dd>
            {guestNotes.trim() && (
              <dd className="text-[13px] text-[#5C5052]">Note: {guestNotes.trim()}</dd>
            )}
          </div>
        </dl>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <a
            href={whatsappConfirmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Docket via WhatsApp
          </a>
          <a
            href={SALON_DATA.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#1C1518] text-[#1C1518] text-[12px] uppercase tracking-[0.18em] font-medium hover:bg-[#1C1518] hover:text-[#F2E7E4] transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Atelier Desk
          </a>
        </div>

        <div className="pt-4 border-t border-[#1C1518]/14 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#5C5052]">
          <button
            type="button"
            onClick={() => {
              setIsConfirmed(false);
              setStep(1);
            }}
            className="underline underline-offset-4 text-[#1C1518] hover:text-[#74531B] cursor-pointer"
          >
            Modify or make another reservation
          </button>
          <Link href="/salon" className="uppercase tracking-[0.16em] text-[#74531B] font-medium">
            Return to Atelier →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Main 3-Step Flow (8 Cols) */}
      <div className="lg:col-span-8 space-y-8">
        {/* Stepper Header */}
        <ol className="grid grid-cols-3 border border-[#1C1518]/16 bg-[#FAF5F3]/60 divide-x divide-[#1C1518]/15">
          {[
            { num: 1 as BookingStep, label: '01 · Service' },
            { num: 2 as BookingStep, label: '02 · Stylist' },
            { num: 3 as BookingStep, label: '03 · Slot & Details' },
          ].map((item) => {
            const active = step === item.num;
            const completed = step > item.num;
            return (
              <li key={item.num}>
                <button
                  type="button"
                  onClick={() => setStep(item.num)}
                  className={`w-full py-4 px-3 sm:px-5 text-left flex items-center justify-between transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#74531B] text-[#F2E7E4]'
                      : completed
                        ? 'bg-[#FAF5F3] text-[#1C1518] hover:bg-[#FAF5F3]/80'
                        : 'text-[#5C5052] hover:text-[#1C1518]'
                  }`}
                >
                  <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.18em] font-medium">
                    {item.label}
                  </span>
                  {completed && <Check className="w-4 h-4 text-[#74531B]" />}
                </button>
              </li>
            );
          })}
        </ol>

        {/* STEP 1: SERVICE SELECTION */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2
                className="text-[28px] sm:text-[32px] leading-tight text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                Select your <span className="italic font-normal">ritual.</span>
              </h2>
              <p className="text-[14px] text-[#5C5052]">
                Choose a primary service. Add-on glosses or bond repair can be tailored during your
                15-minute diagnostic.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {SALON_SERVICE_CATEGORIES.map((category) => {
                const active = categoryFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category)}
                    className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1518] text-[#F2E7E4] border-[#1C1518]'
                        : 'bg-transparent text-[#5C5052] border-[#1C1518]/20 hover:border-[#1C1518] hover:text-[#1C1518]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Service Options */}
            <div className="divide-y divide-[#1C1518]/14 border border-[#1C1518]/16 bg-[#F2E7E4]">
              {filteredServices.map((service) => {
                const isSelected = service.slug === selectedServiceSlug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setSelectedServiceSlug(service.slug)}
                    className={`w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#FAF5F3]' : 'hover:bg-[#FAF5F3]/45'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] tabular-nums tracking-[0.18em] text-[#74531B] font-medium">
                          {service.code}
                        </span>
                        <span
                          className="text-[20px] sm:text-[22px] text-[#1C1518]"
                          style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
                        >
                          {service.title}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#5C5052] max-w-[54ch]">{service.summary}</p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                      <span className="text-[17px] font-medium tabular-nums text-[#1C1518]">
                        {formatInr(service.priceInr)}
                      </span>
                      <span className="text-[12px] tabular-nums text-[#5C5052]">
                        {service.duration}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors cursor-pointer"
              >
                Continue to Stylist
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: STYLIST SELECTION */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2
                className="text-[28px] sm:text-[32px] leading-tight text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                Choose your <span className="italic font-normal">director.</span>
              </h2>
              <p className="text-[14px] text-[#5C5052]">
                Select a specific senior artist or let our desk match your texture to the earliest
                chair.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SALON_DATA.stylists.map((stylist) => {
                const isSelected = selectedStylistId === stylist.id;
                return (
                  <button
                    key={stylist.id}
                    type="button"
                    onClick={() => setSelectedStylistId(stylist.id)}
                    className={`text-left p-6 border transition-colors space-y-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF5F3] border-[#74531B]'
                        : 'bg-[#F2E7E4] border-[#1C1518]/16 hover:border-[#1C1518]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em]">
                      <span className="text-[#74531B] font-medium">{stylist.title}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#74531B]" />}
                    </div>
                    <p
                      className="text-[24px] leading-tight text-[#1C1518]"
                      style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
                    >
                      {stylist.name}
                    </p>
                    <p className="text-[13px] text-[#5C5052] leading-relaxed">
                      {stylist.specialty} · {stylist.experience}
                    </p>
                    <p className="text-[12px] text-[#1C1518]/80 pt-1">{stylist.availability}</p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedStylistId(ANY_STYLIST_ID)}
                className={`text-left p-6 border transition-colors space-y-2.5 cursor-pointer ${
                  selectedStylistId === ANY_STYLIST_ID
                    ? 'bg-[#FAF5F3] border-[#74531B]'
                    : 'bg-[#F2E7E4] border-[#1C1518]/16 hover:border-[#1C1518]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em]">
                  <span className="text-[#74531B] font-medium">Atelier Matched</span>
                  {selectedStylistId === ANY_STYLIST_ID && (
                    <Check className="w-4 h-4 text-[#74531B]" />
                  )}
                </div>
                <p
                  className="text-[24px] leading-tight text-[#1C1518]"
                  style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
                >
                  First Available Director
                </p>
                <p className="text-[13px] text-[#5C5052] leading-relaxed">
                  Our front desk assigns the senior artist best suited to your chosen service and
                  preferred time.
                </p>
              </button>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#5C5052] hover:text-[#1C1518] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Service
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors cursor-pointer"
              >
                Continue to Slot &amp; Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SLOT & GUEST DETAILS */}
        {step === 3 && (
          <form onSubmit={handleConfirm} noValidate className="space-y-8">
            <div className="space-y-1">
              <h2
                className="text-[28px] sm:text-[32px] leading-tight text-[#1C1518]"
                style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
              >
                Preferred slot &amp; <span className="italic font-normal">guest details.</span>
              </h2>
              <p className="text-[14px] text-[#5C5052]">
                Select a daylight window at 14/B Gulmohar Court. No advance payment is required
                online.
              </p>
            </div>

            {/* Date Picker Grid */}
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                Select Date (Closed Mondays)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SALON_DATA.bookingDates.map((dateOption) => {
                  const active = selectedDate === dateOption;
                  return (
                    <button
                      key={dateOption}
                      type="button"
                      onClick={() => setSelectedDate(dateOption)}
                      className={`py-3 px-3.5 text-[13px] tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1C1518] text-[#F2E7E4] border-[#1C1518]'
                          : 'bg-[#F2E7E4] text-[#1C1518] border-[#1C1518]/18 hover:border-[#1C1518]'
                      }`}
                    >
                      {dateOption}
                    </button>
                  );
                })}
              </div>
              {errors.date && <p className="text-[12px] text-[#74531B] font-medium">{errors.date}</p>}
            </div>

            {/* Time Slot Grid */}
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-[0.2em] text-[#74531B] font-medium flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                Select Chair Time
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SALON_DATA.timeSlots.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-3 px-3.5 text-[13px] tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#74531B] text-[#F2E7E4] border-[#74531B]'
                          : 'bg-[#F2E7E4] text-[#1C1518] border-[#1C1518]/18 hover:border-[#1C1518]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.slot && <p className="text-[12px] text-[#74531B] font-medium">{errors.slot}</p>}
            </div>

            {/* Guest Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#1C1518]/14">
              <div className="space-y-2">
                <label
                  htmlFor="booking-guest-name"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#1C1518] font-medium"
                >
                  Full Name *
                </label>
                <input
                  id="booking-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className="w-full px-4 py-3 bg-[#F2E7E4] border border-[#1C1518]/25 text-[14px] text-[#1C1518] placeholder:text-[#5C5052]/70 focus:outline-none focus:border-[#74531B]"
                />
                {errors.name && (
                  <p className="text-[12px] text-[#74531B] font-medium">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-guest-phone"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#1C1518] font-medium"
                >
                  Mobile Number (WhatsApp) *
                </label>
                <input
                  id="booking-guest-phone"
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  className="w-full px-4 py-3 bg-[#F2E7E4] border border-[#1C1518]/25 text-[14px] text-[#1C1518] tabular-nums placeholder:text-[#5C5052]/70 focus:outline-none focus:border-[#74531B]"
                />
                {errors.phone && (
                  <p className="text-[12px] text-[#74531B] font-medium">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label
                  htmlFor="booking-guest-notes"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#1C1518] font-medium"
                >
                  Hair History or Preferences (Optional)
                </label>
                <textarea
                  id="booking-guest-notes"
                  rows={3}
                  value={guestNotes}
                  onChange={(e) => setGuestNotes(e.target.value)}
                  placeholder="Previous colour/henna, bridal date, or quiet-chair preference..."
                  className="w-full px-4 py-3 bg-[#F2E7E4] border border-[#1C1518]/25 text-[14px] text-[#1C1518] placeholder:text-[#5C5052]/70 focus:outline-none focus:border-[#74531B]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#5C5052] hover:text-[#1C1518] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Stylist
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#74531B] text-[#F2E7E4] text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#1C1518] transition-colors cursor-pointer"
              >
                Confirm Chair Reservation
                <Check className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Persistent Editorial Booking Docket Sidebar (4 Cols) */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#FAF5F3] border border-[#1C1518]/18 p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#1C1518]/15">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#74531B] font-medium">
            Reservation Docket
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#5C5052]">MC · 2026</span>
        </div>

        <dl className="space-y-4 text-[14px]">
          <div className="space-y-1 pb-3.5 border-b border-[#1C1518]/12">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C5052]">01 · Ritual</dt>
            <dd
              className="text-[20px] leading-snug text-[#1C1518]"
              style={{ fontFamily: 'var(--font-salon-serif), Georgia, serif' }}
            >
              {selectedService.title}
            </dd>
            <dd className="text-[13px] tabular-nums text-[#5C5052]">
              {selectedService.duration} · {formatInr(selectedService.priceInr)}
            </dd>
          </div>

          <div className="space-y-1 pb-3.5 border-b border-[#1C1518]/12">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C5052]">02 · Director</dt>
            <dd className="text-[15px] font-medium text-[#1C1518]">{stylistDisplayName}</dd>
          </div>

          <div className="space-y-1 pb-3.5 border-b border-[#1C1518]/12">
            <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C5052]">03 · Slot</dt>
            <dd className="text-[15px] tabular-nums text-[#1C1518]">
              {selectedDate} · {selectedSlot}
            </dd>
          </div>
        </dl>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#5C5052]">
            Estimated Tariff
          </span>
          <span className="text-[24px] font-medium tabular-nums text-[#1C1518]">
            {formatInr(selectedService.priceInr)}
          </span>
        </div>

        <p className="text-[12px] leading-[1.6] text-[#5C5052] pt-2 border-t border-[#1C1518]/12">
          Pay at the atelier after your service. Need help choosing a colour ritual? Call{' '}
          <a href={SALON_DATA.phoneHref} className="text-[#74531B] underline underline-offset-4">
            {SALON_DATA.phoneDisplay}
          </a>
          .
        </p>
      </aside>
    </div>
  );
}

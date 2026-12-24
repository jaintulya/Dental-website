'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calculator, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  formatInr,
  getRoomRentForTenure,
  getTotalOpenBeds,
  HOSTEL_DATA,
  TENURE_OPTIONS,
  type TenureKey,
} from '@/data/hostel-pg';
import { RoomPlateReveal } from '@/components/hostel-pg/RoomPlateReveal';

export function RoomFeeCalculator({ showRoomCards = true }: { showRoomCards?: boolean }) {
  const [selectedSlug, setSelectedSlug] = useState<string>(HOSTEL_DATA.rooms[1].slug);
  const [tenure, setTenure] = useState<TenureKey>('semester');

  const activeRoom =
    HOSTEL_DATA.rooms.find((r) => r.slug === selectedSlug) ?? HOSTEL_DATA.rooms[0];
  const tenureObj = TENURE_OPTIONS.find((t) => t.key === tenure) ?? TENURE_OPTIONS[0];

  const effectiveMonthly = getRoomRentForTenure(activeRoom, tenure);
  const monthlySavings = activeRoom.monthlyRentInr - effectiveMonthly;
  const totalTermSavings = monthlySavings * tenureObj.months;
  const moveInPayable = effectiveMonthly + activeRoom.securityDepositInr;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
              <Calculator size={14} aria-hidden="true" />
              Transparent Fee Ledger
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#171A19]">
              Room &amp; Semester Fee Calculator
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525856]">
            Compare monthly, 6-month semester, and 11-month academic year plans. Every figure
            includes 4 fresh meals, 200 Mbps fiber, laundry, and ₹0 brokerage.
          </p>
        </div>

        {/* Interactive Calculator Panel */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Controls */}
          <div className="rounded-2xl border border-[#DED8CC] bg-white p-5 sm:p-7 lg:col-span-7">
            <div>
              <p className="text-xs font-bold tracking-[0.08em] text-[#525856] uppercase">
                1. Choose Room Occupancy
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {HOSTEL_DATA.rooms.map((room) => {
                  const isSelected = room.slug === activeRoom.slug;
                  return (
                    <button
                      key={room.slug}
                      type="button"
                      onClick={() => setSelectedSlug(room.slug)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[64px] flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] ${
                        isSelected
                          ? 'border-[#0C6158] bg-[#E6F2F0]'
                          : 'border-[#DED8CC] bg-[#F4F1EA]/60 hover:border-[#0C6158]/50 hover:bg-white'
                      }`}
                    >
                      <span className="font-[family-name:var(--font-hostel-display)] text-sm font-bold text-[#171A19]">
                        {room.shortLabel}
                      </span>
                      <span className="mt-1 text-xs font-semibold text-[#0C6158] tabular-nums">
                        From {formatInr(room.academicRentInr)}/mo
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold tracking-[0.08em] text-[#525856] uppercase">
                2. Choose Stay Tenure
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {TENURE_OPTIONS.map((opt) => {
                  const isSelected = opt.key === tenure;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setTenure(opt.key)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[60px] flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] ${
                        isSelected
                          ? 'border-[#0C6158] bg-[#0C6158] text-white'
                          : 'border-[#DED8CC] bg-white text-[#171A19] hover:border-[#0C6158]/50'
                      }`}
                    >
                      <span className="text-sm font-bold">{opt.label}</span>
                      <span
                        className={`mt-1 text-[11px] font-medium ${
                          isSelected ? 'text-[#E6F2F0]' : 'text-[#525856]'
                        }`}
                      >
                        {opt.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#DED8CC] bg-[#F4F1EA] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#171A19]">
                  {activeRoom.name} · {activeRoom.floorSizeSqFt}
                </p>
                <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#9A4A06] tabular-nums">
                  {activeRoom.boysOpen} Boys · {activeRoom.girlsOpen} Girls open
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525856]">
                <strong>Electricity Policy:</strong> {activeRoom.electricityNote}.
              </p>
            </div>
          </div>

          {/* Right 5 Cols: Live Financial Breakdown */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DED8CC] bg-white p-5 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-[0.08em] text-[#0C6158] uppercase">
                  Live Cost Breakdown
                </span>
                {totalTermSavings > 0 && (
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#9A4A06] tabular-nums">
                    Save {formatInr(totalTermSavings)} total
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-hostel-display)] text-4xl font-extrabold tracking-[-0.03em] text-[#171A19] tabular-nums">
                  {formatInr(effectiveMonthly)}
                </span>
                <span className="text-sm font-semibold text-[#525856]">/ month</span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#525856]">
                {activeRoom.name} · {tenureObj.label} plan
              </p>

              <dl className="mt-5 divide-y divide-[#EAE5DA] text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#525856]">4 Meals + 200 Mbps Wi-Fi + Laundry</dt>
                  <dd className="font-bold text-[#0C6158]">Included</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#525856]">Refundable Security Deposit (1 Month)</dt>
                  <dd className="font-bold text-[#171A19] tabular-nums">
                    {formatInr(activeRoom.securityDepositInr)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#525856]">Brokerage / Admission Fee</dt>
                  <dd className="font-bold text-[#9A4A06] tabular-nums">₹0 (Zero Brokerage)</dd>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <dt className="font-bold text-[#171A19]">First-Day Move-in Payable</dt>
                  <dd className="font-[family-name:var(--font-hostel-display)] text-lg font-extrabold text-[#171A19] tabular-nums">
                    {formatInr(moveInPayable)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href={`/hostel-pg/visit?room=${activeRoom.slug}`}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0C6158] px-4 text-sm font-bold text-white transition-colors hover:bg-[#094D46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] focus-visible:ring-offset-2"
              >
                <span>Book Visit for This Room</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={`/hostel-pg/rooms/${activeRoom.slug}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#DED8CC] bg-[#F4F1EA] px-4 text-sm font-semibold text-[#171A19] transition-colors hover:border-[#0C6158] hover:text-[#0C6158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] focus-visible:ring-offset-2"
              >
                Full Specs
              </Link>
            </div>
          </div>
        </div>

        {/* Room Plates with Scroll-Triggered clip-path Reveals */}
        {showRoomCards && (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOSTEL_DATA.rooms.map((room) => {
              const totalOpen = getTotalOpenBeds(room);
              return (
                <article
                  key={room.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[#DED8CC] bg-white p-4"
                >
                  <div>
                    <RoomPlateReveal
                      src={room.image}
                      alt={room.imageAlt}
                      sizes="(max-width: 768px) 94vw, 31vw"
                      badge={room.badge}
                    />

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#525856]">
                        {room.sharing} · {room.floorSizeSqFt}
                      </span>
                      <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#9A4A06] tabular-nums">
                        {totalOpen} beds open
                      </span>
                    </div>

                    <h3 className="mt-2 font-[family-name:var(--font-hostel-display)] text-xl font-bold tracking-[-0.02em] text-[#171A19]">
                      {room.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#525856]">{room.summary}</p>

                    <ul className="mt-3.5 space-y-1.5 text-xs font-medium text-[#171A19]">
                      {room.roomSpecs.slice(0, 2).map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-[#0C6158]"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EAE5DA] pt-4">
                    <div>
                      <p className="text-[11px] font-semibold text-[#525856]">Monthly All-In</p>
                      <p className="font-[family-name:var(--font-hostel-display)] text-xl font-extrabold text-[#0C6158] tabular-nums">
                        {formatInr(room.monthlyRentInr)}
                        <span className="text-xs font-semibold text-[#525856]"> / mo</span>
                      </p>
                    </div>
                    <Link
                      href={`/hostel-pg/rooms/${room.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#DED8CC] bg-[#F4F1EA] px-3.5 text-xs font-bold text-[#171A19] transition-colors hover:border-[#0C6158] hover:bg-[#0C6158] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158]"
                    >
                      <span>View Room</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-6 flex items-center gap-2 text-xs font-medium text-[#525856]">
          <ShieldCheck size={15} className="shrink-0 text-[#0C6158]" aria-hidden="true" />
          <span>
            100% refundable security deposit documented on signed parent/student agreement. Zero
            brokerage or hidden admission charges.
          </span>
        </p>
      </div>
    </section>
  );
}

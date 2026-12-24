'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GYM_DATA, type GymClassSlot, type GymDiscipline } from '@/data/gym';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

type DayFilter = 'ALL' | GymClassSlot['day'];
type DisciplineFilter = 'All' | GymDiscipline;

const DAYS: DayFilter[] = ['ALL', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DISCIPLINES: DisciplineFilter[] = [
  'All',
  'Strength',
  'Conditioning',
  'Mobility',
  'Open Floor',
];

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
};

export function ScheduleFilter({ compact = false }: { compact?: boolean }) {
  const [selectedDay, setSelectedDay] = useState<DayFilter>('ALL');
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<DisciplineFilter>('All');

  const filteredSlots = GYM_DATA.schedule.filter((slot) => {
    const dayMatch = selectedDay === 'ALL' || slot.day === selectedDay;
    const disciplineMatch =
      selectedDiscipline === 'All' || slot.discipline === selectedDiscipline;
    return dayMatch && disciplineMatch;
  });

  const visibleSlots = compact ? filteredSlots.slice(0, 8) : filteredSlots;

  return (
    <div className="border border-[#F4F3EE]/12 bg-[#141518]">
      {/* Filter Controls Header */}
      <div className="flex flex-col gap-4 border-b border-[#F4F3EE]/12 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Day Selector with layoutId spring */}
        <div
          role="tablist"
          aria-label="Filter schedule by day"
          className="flex flex-wrap gap-1.5"
        >
          {DAYS.map((day) => {
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(day)}
                className={`relative min-h-[40px] px-3.5 py-2 font-[family-name:var(--font-gym-mono)] text-[11px] font-bold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B] ${
                  active
                    ? 'text-[#09090B]'
                    : 'border border-[#F4F3EE]/12 bg-[#09090B] text-[#9EA3AE] hover:text-[#F4F3EE]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="schedule-day-pill"
                    transition={SPRING_TRANSITION}
                    className="absolute inset-0 bg-[#FF521B]"
                  />
                )}
                <span className="relative z-10">{day}</span>
              </button>
            );
          })}
        </div>

        {/* Discipline Selector with layoutId spring */}
        <div
          role="tablist"
          aria-label="Filter schedule by discipline"
          className="flex flex-wrap gap-1.5"
        >
          {DISCIPLINES.map((discipline) => {
            const active = selectedDiscipline === discipline;
            return (
              <button
                key={discipline}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDiscipline(discipline)}
                className={`relative min-h-[38px] px-3 py-1.5 font-[family-name:var(--font-gym-mono)] text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF521B] ${
                  active
                    ? 'text-[#FF521B]'
                    : 'text-[#9EA3AE] hover:text-[#F4F3EE]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="schedule-discipline-underline"
                    transition={SPRING_TRANSITION}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF521B]"
                  />
                )}
                <span className="relative z-10">{discipline}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Telemetry Count Strip */}
      <div className="flex items-center justify-between border-b border-[#F4F3EE]/12 bg-[#09090B]/70 px-4 py-2.5 font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase sm:px-6">
        <span>
          SHOWING{' '}
          <strong className="text-[#FF521B] tabular-nums">
            {visibleSlots.length}
          </strong>{' '}
          OF{' '}
          <span className="tabular-nums">{filteredSlots.length}</span> MATCHING
          FLOOR SESSIONS
        </span>
        <span className="hidden sm:inline">MAX 10 LIFTERS / COACHED BAY</span>
      </div>

      {/* Timetable Rows */}
      {visibleSlots.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-[family-name:var(--font-gym-mono)] text-xs tracking-[0.14em] text-[#9EA3AE] uppercase">
            NO SESSIONS MATCH THAT DAY + DISCIPLINE COMBINATION.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDay('ALL');
              setSelectedDiscipline('All');
            }}
            className="mt-4 inline-flex min-h-[40px] items-center bg-[#FF521B] px-4 py-2 font-[family-name:var(--font-gym-mono)] text-[11px] font-bold tracking-[0.14em] text-[#09090B] uppercase"
          >
            RESET SCHEDULE FILTERS
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#F4F3EE]/10">
          {visibleSlots.map((slot) => {
            const holdUrl = buildWhatsAppLink(
              GYM_DATA.whatsappNumber,
              `Hi Loha 14 Barbell Club, I would like to hold a trial spot for ${slot.className} (${slot.day} at ${slot.time}).`
            );
            const isLowSpots = slot.spotsLeft <= 3;

            return (
              <div
                key={slot.id}
                className="grid grid-cols-1 gap-3 px-4 py-4 transition-colors hover:bg-[#09090B]/50 sm:px-6 md:grid-cols-12 md:items-center md:gap-4"
              >
                {/* Day + Time */}
                <div className="flex items-center gap-3 md:col-span-3">
                  <span className="inline-flex min-w-[44px] justify-center border border-[#F4F3EE]/15 bg-[#09090B] px-2 py-1 font-[family-name:var(--font-gym-mono)] text-[10px] font-bold tracking-[0.14em] text-[#FF521B] uppercase">
                    {slot.day}
                  </span>
                  <span className="font-[family-name:var(--font-gym-mono)] text-sm font-semibold text-[#F4F3EE] tabular-nums">
                    {slot.time}
                  </span>
                </div>

                {/* Class Name & Coach */}
                <div className="md:col-span-4">
                  <p className="text-[15px] font-semibold text-[#F4F3EE]">
                    {slot.className}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-gym-mono)] text-[11px] text-[#9EA3AE]">
                    {slot.coach} · {slot.discipline}
                  </p>
                </div>

                {/* Intensity & Capacity */}
                <div className="flex flex-wrap items-center gap-3 md:col-span-3">
                  <span className="border border-[#F4F3EE]/15 bg-[#09090B] px-2.5 py-1 font-[family-name:var(--font-gym-mono)] text-[10px] font-semibold tracking-[0.12em] text-[#9EA3AE] uppercase">
                    {slot.intensity}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tabular-nums ${
                      isLowSpots ? 'text-[#FF521B]' : 'text-[#9EA3AE]'
                    }`}
                  >
                    {slot.spotsLeft}/{slot.maxCapacity} OPEN
                  </span>
                </div>

                {/* Hold Spot CTA */}
                <div className="md:col-span-2 md:text-right">
                  <a
                    href={holdUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#F4F3EE]/20 bg-[#09090B] px-3 py-1.5 font-[family-name:var(--font-gym-mono)] text-[10px] font-bold tracking-[0.14em] text-[#F4F3EE] uppercase transition-colors hover:border-[#FF521B] hover:bg-[#FF521B] hover:text-[#09090B]"
                  >
                    <span>HOLD SPOT</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

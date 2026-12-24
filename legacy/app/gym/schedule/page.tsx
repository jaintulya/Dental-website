import type { Metadata } from 'next';
import { ScheduleFilter } from '@/components/gym/ScheduleFilter';

export const metadata: Metadata = {
  title: 'Floor Schedule',
  description:
    'Filter weekly strength, conditioning, mobility, and open calibrated floor bays at Loha 14 Barbell Club, Foundry Lane, Sector C (Sample).',
};

export default function GymSchedulePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <header className="border-b border-[#F4F3EE]/14 pb-10">
        <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
          {'03 // WEEKLY BAY TIMETABLE'}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.92] tracking-[0.02em] text-[#F4F3EE] uppercase">
          LIVE FLOOR SCHEDULE
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#9EA3AE] sm:text-[16px]">
          Every coached bay is capped at 10 lifters so you always have an assigned IPF rack or turf
          lane. Filter by day or discipline and hold a trial spot directly on WhatsApp.
        </p>
      </header>

      <div className="mt-10">
        <ScheduleFilter />
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { GYM_DATA } from '@/data/gym';
import { MembershipCalculator } from '@/components/gym/MembershipCalculator';

export const metadata: Metadata = {
  title: 'Memberships & PT Calculator',
  description:
    'Transparent monthly, quarterly, and annual INR memberships with live 1-on-1 personal training add-on pricing at Loha 14 Barbell Club, Sample District.',
};

export default function GymMembershipsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <header className="border-b border-[#F4F3EE]/14 pb-10">
        <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
          {'04 // TRANSPARENT FLOOR RATES'}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.92] tracking-[0.02em] text-[#F4F3EE] uppercase">
          MEMBERSHIP & PT CALCULATOR
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#9EA3AE] sm:text-[16px]">
          Switch between monthly, quarterly, and annual cadences or toggle +8 Personal Training
          sessions per month to see exact ₹ totals upfront. Zero hidden enrollment fees.
        </p>
      </header>

      <div className="mt-10">
        <MembershipCalculator />
      </div>

      <section aria-labelledby="policies-heading" className="mt-16 border-t border-[#F4F3EE]/14 pt-12">
        <h2
          id="policies-heading"
          className="font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.03em] text-[#F4F3EE] uppercase"
        >
          WAREHOUSE FLOOR STANDARDS
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {GYM_DATA.facilityLedger.map((spec) => (
            <div
              key={spec.index}
              className="border border-[#F4F3EE]/14 bg-[#141518] p-6"
            >
              <p className="font-[family-name:var(--font-gym-mono)] text-[11px] font-semibold tracking-[0.14em] text-[#FF521B] uppercase">
                {spec.index} · {spec.metric}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-gym-display)] text-2xl tracking-[0.02em] text-[#F4F3EE] uppercase">
                {spec.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9EA3AE]">{spec.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

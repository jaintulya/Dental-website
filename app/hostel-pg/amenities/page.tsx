import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel-pg';
import { WeeklyMessMenu } from '@/components/hostel-pg/WeeklyMessMenu';

export const metadata: Metadata = {
  title: '7-Day Mess Menu & Student Amenities',
  description:
    'Explore the 7-day home-style vegetarian mess menu prepared by Head Cook Shankar Bhai, 200 Mbps fiber Wi-Fi, twice-weekly laundry, and residence house rules at Kamra 22.',
};

export default function HostelAmenitiesPage() {
  return (
    <div className="bg-[#F4F1EA]">
      <section className="border-b border-[#DED8CC] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
            Everything Included in Monthly Rent
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#171A19]">
            Mess Kitchen, Fiber Study Bay &amp; Daily Care
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525856] sm:text-base">
            No extra laundry charges, no external tiffin hunting, and no slow shared broadband.
            Every operational detail is managed in-house by our Sector C team.
          </p>
        </div>
      </section>

      <WeeklyMessMenu />

      {/* Structured Amenity Groups */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {HOSTEL_DATA.amenityGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#DED8CC] bg-white p-6"
              >
                <h2 className="font-[family-name:var(--font-hostel-display)] text-xl font-bold text-[#171A19]">
                  {group.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525856]">{group.subtitle}</p>
                <ul className="mt-5 space-y-4">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#0C6158]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#171A19]">{item.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#525856]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Transparent House Rules */}
          <div className="mt-12 rounded-2xl border border-[#DED8CC] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-[#0C6158] uppercase">
                  <ShieldCheck size={14} aria-hidden="true" />
                  Clear Residence Policy
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-hostel-display)] text-2xl font-extrabold text-[#171A19]">
                  House Rules Agreed With Parents &amp; Students
                </h2>
              </div>
              <Link
                href="/hostel-pg/visit"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0C6158] px-4 text-sm font-bold text-white transition-colors hover:bg-[#094D46]"
              >
                <span>Schedule Taste &amp; Tour</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {HOSTEL_DATA.houseRules.map((rule) => (
                <li
                  key={rule}
                  className="rounded-xl border border-[#EAE5DA] bg-[#F4F1EA] p-4 text-sm leading-relaxed text-[#171A19]"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

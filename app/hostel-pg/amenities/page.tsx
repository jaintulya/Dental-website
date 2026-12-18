import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { HOSTEL_DATA } from '@/data/hostel';

export const metadata: Metadata = {
  title: 'Meals, Wi-Fi & House Rules | Aura Living',
  description:
    'Weekly 7-day dining schedule, 300 Mbps Wi-Fi, automated laundry room, and biometric security guidelines.',
};

export default function HostelAmenitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold tracking-[0.2em] text-[#E36414] uppercase">
          02 / Daily Dining & Facilities
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-4xl font-bold text-[#0F4C5C] sm:text-5xl">
          Weekly Mess Menu & Common Spaces
        </h1>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-6">
          <div className="relative aspect-[16/10]">
            <Image
              src="/assets/hostel-pg/dining-lounge.jpg"
              alt="Clean sunlit common dining and coworking study table lounge"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <div className="p-6">
            <h2 className="font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#0F4C5C]">
              Study Lounge & Dining Room
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              In-house kitchen prepares fresh tiffins and balanced home meals —
              never outsourced to industrial contractors.
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          {HOSTEL_DATA.safetyRules.map((rule) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h2 className="font-bold text-[#0F4C5C]">{rule.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {rule.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-[family-name:var(--font-hostel-display)] text-3xl font-bold text-[#0F4C5C]">
          Weekly 7-Day Kitchen Rotation
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#EEF5F6] text-xs font-bold text-[#0F4C5C] uppercase">
              <tr>
                <th className="p-4">Day</th>
                <th className="p-4">Breakfast</th>
                <th className="p-4">Lunch / Tiffin</th>
                <th className="p-4">Dinner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {HOSTEL_DATA.weeklyMealSample.map((row) => (
                <tr key={row.day}>
                  <td className="p-4 font-bold text-[#E36414]">{row.day}</td>
                  <td className="p-4">{row.breakfast}</td>
                  <td className="p-4">{row.lunch}</td>
                  <td className="p-4">{row.dinner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Link
        href="/hostel-pg/visit"
        className="mt-10 inline-flex min-h-[46px] items-center rounded-xl bg-[#E36414] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#0F4C5C]"
      >
        Taste Lunch & Tour Rooms →
      </Link>
    </div>
  );
}

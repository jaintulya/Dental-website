import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel';

export const metadata: Metadata = {
  title: 'Rooms & Monthly Rent | Aura Living PG & Hostel',
  description:
    'Transparent monthly rental tariffs and room dimensions for single, twin, and triple-sharing rooms in Vastrapur.',
};

export default function HostelRoomsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#E36414] uppercase">
            01 / Residency Tariffs
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-4xl font-bold text-[#0F4C5C] sm:text-5xl">
            Single, Twin &amp; Triple Rooms
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            All plans include three fresh vegetarian meals daily, 300 Mbps fiber
            Wi-Fi, laundry machines, and biometric main-gate security.
          </p>
        </div>
        <Link
          href="/hostel-pg/visit"
          className="inline-flex min-h-[44px] w-fit items-center rounded-xl bg-[#E36414] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#0F4C5C]"
        >
          Schedule Room Walkthrough
        </Link>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {HOSTEL_DATA.rooms.map((room) => (
          <div
            key={room.slug}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div>
              <div className="relative aspect-[16/10] bg-slate-100">
                <Image
                  src={room.image}
                  alt={room.imageAlt}
                  fill
                  sizes="(max-width: 768px) 92vw, 31vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[11px] font-bold tracking-wider text-[#E36414] uppercase">
                  {room.floorSizeSqFt} · {room.bedsAvailable} Beds Available
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#0F4C5C]">
                  {room.name}
                </h2>
                <p className="mt-2 text-2xl font-bold text-[#0F4C5C]">
                  ₹{room.monthlyRentInr.toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-normal text-slate-500">/ mo</span>
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {room.roomSpecs.map((sp) => (
                    <li key={sp} className="flex items-start gap-2">
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-emerald-700"
                      />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6">
              <Link
                href={`/hostel-pg/rooms/${room.slug}`}
                className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F4C5C] text-xs font-bold tracking-wider text-white uppercase hover:bg-[#E36414]"
              >
                Full Room Specs &amp; Visit Booking
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Side-by-Side Comparison Table */}
      <section className="mt-16 border-t border-slate-200 pt-14">
        <h2 className="font-[family-name:var(--font-hostel-display)] text-3xl font-bold text-[#0F4C5C]">
          Side-by-Side Room Comparison
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-[#0F4C5C] text-[11px] font-bold tracking-wider text-white uppercase">
              <tr>
                <th className="p-4">Occupancy Type</th>
                <th className="p-4">Floor Area</th>
                <th className="p-4">Monthly Rent</th>
                <th className="p-4">Refundable Deposit</th>
                <th className="p-4">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {HOSTEL_DATA.rooms.map((room) => (
                <tr key={room.slug}>
                  <td className="p-4 font-bold text-[#0F4C5C]">{room.name}</td>
                  <td className="p-4">{room.floorSizeSqFt}</td>
                  <td className="p-4 font-semibold text-[#0F4C5C]">
                    ₹{room.monthlyRentInr.toLocaleString('en-IN')} / mo
                  </td>
                  <td className="p-4">
                    ₹{room.securityDepositInr.toLocaleString('en-IN')}
                  </td>
                  <td className="p-4">{room.idealFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

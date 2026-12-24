import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import {
  formatInr,
  getTotalOpenBeds,
  HOSTEL_DATA,
} from '@/data/hostel-pg';
import { VisitBookingForm } from '@/components/hostel-pg/VisitBookingForm';

export function generateStaticParams() {
  return HOSTEL_DATA.rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = HOSTEL_DATA.rooms.find((r) => r.slug === slug);
  if (!room) return { title: 'Room Not Found' };
  return {
    title: `${room.name} (${formatInr(room.monthlyRentInr)}/mo)`,
    description: room.summary,
  };
}

export default async function HostelRoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = HOSTEL_DATA.rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const totalOpen = getTotalOpenBeds(room);
  const moveInTotal = room.monthlyRentInr + room.securityDepositInr;

  return (
    <div className="bg-[#F4F1EA] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/hostel-pg/rooms"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#0C6158] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Compare All Room Tiers</span>
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Cols: Photo, Breakdown & Specs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#9A4A06] tabular-nums">
                {totalOpen} beds open now
              </span>
              <span className="rounded-full border border-[#DED8CC] bg-white px-3 py-1 text-xs font-semibold text-[#171A19] tabular-nums">
                {room.floorSizeSqFt}
              </span>
              <span className="rounded-full bg-[#E6F2F0] px-3 py-1 text-xs font-bold text-[#0C6158]">
                {room.sharing}
              </span>
            </div>

            <h1 className="mt-3 font-[family-name:var(--font-hostel-display)] text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#171A19]">
              {room.name}
            </h1>

            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#525856]">
              {room.summary}
            </p>

            {/* Primary Room Photo */}
            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-[#DED8CC] bg-white">
              <Image
                src={room.image}
                alt={room.imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="object-cover"
              />
            </div>

            {/* Zero-Surprise Rent Breakdown */}
            <div className="mt-7 rounded-2xl border border-[#DED8CC] bg-white p-5 sm:p-6">
              <p className="text-xs font-bold tracking-[0.1em] text-[#0C6158] uppercase">
                Zero-Surprise Monthly &amp; Semester Breakdown
              </p>
              <dl className="mt-4 divide-y divide-[#EAE5DA] text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#525856]">Monthly All-Inclusive Rent (4 Meals + Wi-Fi)</dt>
                  <dd className="font-[family-name:var(--font-hostel-display)] text-lg font-extrabold text-[#0C6158] tabular-nums">
                    {formatInr(room.monthlyRentInr)} / mo
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#525856]">6-Month Semester Rate</dt>
                  <dd className="font-bold text-[#171A19] tabular-nums">
                    {formatInr(room.semesterRentInr)} / mo
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#525856]">11-Month Academic Year Rate</dt>
                  <dd className="font-bold text-[#171A19] tabular-nums">
                    {formatInr(room.academicRentInr)} / mo
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#525856]">Refundable Security Deposit (1 Month)</dt>
                  <dd className="font-bold text-[#171A19] tabular-nums">
                    {formatInr(room.securityDepositInr)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#525856]">Brokerage / Admission Fee</dt>
                  <dd className="font-bold text-[#9A4A06] tabular-nums">₹0 (Zero Brokerage)</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="font-bold text-[#171A19]">
                    Total Payable at Move-in (Monthly Plan + Deposit)
                  </dt>
                  <dd className="font-[family-name:var(--font-hostel-display)] text-base font-extrabold text-[#171A19] tabular-nums">
                    {formatInr(moveInTotal)}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 rounded-xl bg-[#F4F1EA] px-3.5 py-2.5 text-xs text-[#171A19]">
                <strong>Electricity Policy:</strong> {room.electricityNote}.
              </p>
            </div>

            {/* Boys & Girls Wing Live Availability */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DED8CC] bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wide text-[#0C6158] uppercase">
                    Boys Wing · Block A
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#9A4A06] tabular-nums">
                    {room.boysOpen} open
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#525856]">
                  Facility Manager: <strong className="text-[#171A19]">Rohit Malviya</strong> ·
                  Floors 1 &amp; 2 with biometric entry &amp; night guard.
                </p>
              </div>
              <div className="rounded-2xl border border-[#DED8CC] bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wide text-[#0C6158] uppercase">
                    Girls Wing · Block B
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#9A4A06] tabular-nums">
                    {room.girlsOpen} open
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#525856]">
                  Resident Warden:{' '}
                  <strong className="text-[#171A19]">Mrs. Sunita Chouhan</strong> · Floors 3 &amp; 4
                  with separate biometric gate &amp; parent SMS alerts.
                </p>
              </div>
            </div>

            {/* Room Specs & Daily Inclusions */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DED8CC] bg-white p-5">
                <h2 className="font-[family-name:var(--font-hostel-display)] text-lg font-bold text-[#171A19]">
                  Room Layout &amp; Furniture
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#171A19]">
                  {room.roomSpecs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#0C6158]"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[#DED8CC] bg-white p-5">
                <h2 className="font-[family-name:var(--font-hostel-display)] text-lg font-bold text-[#171A19]">
                  Daily Services Included
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#171A19]">
                  {room.dailyInclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldCheck
                        size={16}
                        className="mt-0.5 shrink-0 text-[#0C6158]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm text-[#525856]">
              <Users size={15} className="shrink-0 text-[#0C6158]" aria-hidden="true" />
              <span>
                <strong className="text-[#171A19]">Ideal for:</strong> {room.idealFor}
              </span>
            </p>
          </div>

          {/* Right 5 Cols: Sticky Visit Form */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <VisitBookingForm defaultRoomSlug={room.slug} compact />
          </aside>
        </div>
      </div>
    </div>
  );
}

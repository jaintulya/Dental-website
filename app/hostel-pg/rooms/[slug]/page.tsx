import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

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
    title: `${room.name} | Aura Living`,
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/hostel-pg/rooms"
        className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#E36414] uppercase hover:underline"
      >
        <ArrowLeft size={14} />
        <span>Compare All Room Sharing Types</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-lg bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800 uppercase">
            {room.bedsAvailable} Beds Available · {room.floorSizeSqFt}
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-hostel-display)] text-4xl font-bold text-[#0F4C5C] sm:text-5xl">
            {room.name}
          </h1>
          <p className="mt-2 text-lg font-bold text-[#E36414]">
            ₹{room.monthlyRentInr.toLocaleString('en-IN')} / month · Deposit ₹
            {room.securityDepositInr.toLocaleString('en-IN')}
          </p>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src={room.image}
              alt={room.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-700">
            {room.summary}
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-500">
            Ideal for: {room.idealFor}
          </p>

          <h2 className="mt-8 font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#0F4C5C]">
            Room Furniture & Daily Inclusions
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            {room.roomSpecs.map((spec) => (
              <li key={spec} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold tracking-wider text-[#E36414] uppercase">
              Zero Brokerage Direct Inspection
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-hostel-display)] text-2xl font-bold text-[#0F4C5C]">
              Book Visit for {room.name}
            </h2>
            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={HOSTEL_DATA.brand}
                whatsappNumber={HOSTEL_DATA.whatsappNumber}
                submitLabel="Schedule Room Walkthrough"
                selectLabel="Room Type"
                defaultOption={room.name}
                options={HOSTEL_DATA.rooms.map((r) => ({
                  label: `${r.name} (₹${r.monthlyRentInr.toLocaleString('en-IN')}/mo)`,
                  value: r.name,
                }))}
                secondaryFieldLabel="Move-in Month & Student / Job Note"
                secondaryFieldPlaceholder="e.g. August Semester · Parent accompanying"
                theme="light"
                buttonClassName="bg-[#E36414] text-white hover:bg-[#0F4C5C] rounded-xl uppercase tracking-wider text-xs font-bold"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

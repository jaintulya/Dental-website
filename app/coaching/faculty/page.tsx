import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, CheckCircle2, Clock } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';

export const metadata: Metadata = {
  title: 'Senior Faculty | Aura Academy',
  description:
    'Meet our Physics, Biology/Chemistry, and Mathematics mentors teaching full-time at Navrangpura.',
};

const DOUBT_BOOTH_STANDARDS = [
  {
    title: 'Subject Lead Doubt Booths Daily',
    detail:
      'Every afternoon between 2:00 PM and 4:15 PM, faculty sit beside students at dedicated open tables — never outsourced to recent college graduates.',
  },
  {
    title: 'Zero Batch Shuffling',
    detail:
      'Unlike mega-chains that siphon top scorers away into star batches after Month 2, every section keeps the same senior department heads year-round.',
  },
  {
    title: 'Bi-Weekly Parent Performance Briefs',
    detail:
      'Parents receive clear chapter-wise conceptual vs speed reports on WhatsApp so weak areas are flagged before board exams clash.',
  },
];

export default function CoachingFacultyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
            02 / Educators
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-coaching-display)] text-4xl font-bold text-[#0F2447] sm:text-5xl">
            Dedicated Full-Time Faculty
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Senior permanent faculty handling both main classroom derivations
            and afternoon individual doubt clinics inside our Navrangpura center.
          </p>
        </div>
        <Link
          href="/coaching/contact"
          className="inline-flex min-h-[44px] w-fit items-center rounded-lg bg-[#D97706] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#0F2447]"
        >
          Schedule Faculty Demo Session
        </Link>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {COACHING_DATA.faculty.map((prof) => (
          <article
            key={prof.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              <Image
                src={prof.image}
                alt={prof.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 31vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
                  <Award size={13} />
                  <span>{prof.experience}</span>
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-coaching-display)] text-2xl font-bold text-[#0F2447]">
                  {prof.name}
                </h2>
                <p className="text-xs font-semibold text-[#D97706]">
                  {prof.subject}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  {prof.qualificationNote}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {prof.approach}
                </p>
              </div>
              <Link
                href="/coaching/contact"
                className="mt-5 inline-flex min-h-[42px] w-fit items-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-[#0F2447] uppercase hover:bg-[#0F2447] hover:text-white"
              >
                Request Subject Counselling
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#D97706] uppercase">
          <Clock size={14} />
          <span>Afternoon Support Architecture</span>
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-3xl font-bold text-[#0F2447]">
          How Mentors Stay Accessible Outside Lectures
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {DOUBT_BOOTH_STANDARDS.map((item) => (
            <div key={item.title} className="rounded-xl bg-slate-50 p-6">
              <p className="flex items-center gap-2 font-bold text-[#0F2447]">
                <CheckCircle2 size={16} className="shrink-0 text-[#0D9488]" />
                <span>{item.title}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

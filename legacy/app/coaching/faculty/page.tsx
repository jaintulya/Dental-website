import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { DocumentaryFrame } from '@/components/coaching/DocumentaryFrame';

export const metadata: Metadata = {
  title: 'Academic Director & Core Faculty',
  description:
    'Meet Sankhya 96 Institute department heads: Academic Director Prof. Arvind Maheshwari (M.Tech IIT Kanpur), Dr. Shweta Garg (PhD ISI), Prof. Rajeev Saxena (Ex-IIT Roorkee), and Dr. Nidhi Khandelwal (MD).',
};

export default function CoachingFacultyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b-2 border-[#0B192C] pb-6">
        <p className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.14em] text-[#123F7A] uppercase">
          CORE ACADEMIC LEADERSHIP · KOTA CAMPUS
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-coach-display)] text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.025em] text-[#0B192C]">
          Department Heads Who Teach Every Batch
        </h1>
        <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-[#445368] sm:text-base">
          At {COACHING_DATA.brand.name}, senior faculty never delegate core
          batches to junior substitutes. Every 36-student hall is taught
          directly by our IIT, ISI, and MD department heads from Day 1 through
          final mock revisions.
        </p>
      </div>

      {/* Faculty Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {COACHING_DATA.faculty.map((member) => (
          <article
            key={member.id}
            className={`flex flex-col justify-between border bg-white p-6 ${
              member.isDirector
                ? 'border-2 border-[#0B192C]'
                : 'border-[#0B192C]/20'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.1em] uppercase">
                <span className="bg-[#EAF0F8] px-2.5 py-0.5 text-[#123F7A]">
                  {member.department}
                </span>
                <span className="text-[#445368] tabular-nums">
                  {member.experienceYears} YEARS TEACHING EXPERIENCE
                </span>
              </div>

              <h2 className="mt-3.5 font-[family-name:var(--font-coach-display)] text-2xl font-bold text-[#0B192C]">
                {member.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#123F7A]">
                {member.role}
              </p>

              <p className="mt-3 inline-flex items-center gap-2 border border-[#0B192C]/15 bg-[#F5F7FA] px-3 py-1.5 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#0B192C]">
                <GraduationCap
                  size={15}
                  className="text-[#C23424]"
                  aria-hidden="true"
                />
                <span>{member.credentials}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#445368]">
                {member.mentorshipNote}
              </p>
            </div>

            <div className="mt-5 border-t border-[#0B192C]/15 pt-3.5 font-[family-name:var(--font-coach-mono)] text-[11px] text-[#445368]">
              <span className="font-semibold text-[#0B192C]">
                SPECIALIZATION:{' '}
              </span>
              <span>{member.specialization}</span>
            </div>
          </article>
        ))}
      </div>

      {/* Documentary Mentorship & Study Strips */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <DocumentaryFrame
          src="/assets/coaching/mentorship.jpg"
          alt="Faculty mentor reviewing problem sheets with students at Sankhya 96 Institute"
          caption="DAILY HOD DOUBT DESK · BLOCK C-14"
          indexLabel="KOTA CAMPUS"
          preload
        />
        <DocumentaryFrame
          src="/assets/coaching/hero.jpg"
          alt="Small-batch academic coaching session in progress at Sankhya 96 Institute, Kota"
          caption="SMALL-BATCH LECTURE STUDIO · 36 SEATS MAX"
          indexLabel="PEDAGOGY"
        />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-2 border-[#0B192C] bg-white p-6">
        <div>
          <p className="font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#C23424] uppercase">
            EXPERIENCE THE TEACHING FIRST-HAND
          </p>
          <p className="mt-1 font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
            Attend a Live Demo Class with Prof. Arvind Maheshwari or Our HODs
          </p>
        </div>
        <Link
          href="/coaching/admissions#scholarship-form"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#C23424] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#A6281A]"
        >
          <span>Book Demo Sitting</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

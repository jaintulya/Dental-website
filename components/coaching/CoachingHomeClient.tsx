'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { COACHING_DATA, type CoachingCourse } from '@/data/coaching';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

type TrackFilter = 'All' | CoachingCourse['track'];

const TRACK_FILTERS: TrackFilter[] = [
  'All',
  'JEE Engineering',
  'NEET Medical',
  'Foundation 9–10',
  'Repeaters Batch',
];

const TOPPERS = [
  {
    name: 'Kabir Mehta',
    badge: '99.42 %ile · JEE Main',
    program: 'Two-Year JEE Pinnacle',
    highlight: 'AIR 4,180 · IIT Gandhinagar Admit',
  },
  {
    name: 'Riya Patel',
    badge: '675 / 720 · NEET UG',
    program: 'Two-Year NEET Intensive',
    highlight: 'BJ Medical College, Ahmedabad',
  },
  {
    name: 'Devansh Joshi',
    badge: '99.18 %ile · JEE Main',
    program: 'One-Year Repeaters Batch',
    highlight: 'Jumped from 89.4 to 99.18 %ile',
  },
  {
    name: 'Nidhi Kulkarni',
    badge: '98.6% Boards · NTSE',
    program: 'Class 10 Foundation',
    highlight: 'Stage-1 Merit + 100 in Science',
  },
];

const UPCOMING_BATCHES = [
  {
    name: 'JEE 2-Year Pinnacle (Class 11)',
    starts: '12 May 2026',
    timings: 'Mon/Wed/Fri/Sat · 4:15 – 7:45 PM',
    seatsLeft: '6 seats left',
    urgent: true,
  },
  {
    name: 'NEET UG 2-Year Core (Class 11)',
    starts: '15 May 2026',
    timings: 'Tue/Thu/Sat · 4:00 – 7:30 PM',
    seatsLeft: '5 seats left',
    urgent: true,
  },
  {
    name: 'Class 9 & 10 Science Foundation',
    starts: '20 May 2026',
    timings: 'Sat Morning + 2 Weekday Slots',
    seatsLeft: '9 seats left',
    urgent: false,
  },
  {
    name: 'Repeaters / Rank Booster (Morning)',
    starts: '02 June 2026',
    timings: 'Mon–Sat · 8:30 AM – 1:15 PM',
    seatsLeft: '4 seats left',
    urgent: true,
  },
];

const CAMPUS_GALLERY = [
  {
    src: '/assets/coaching/hero.jpg',
    alt: 'Structured small-batch lecture classroom at Aura Academy',
    caption: 'Capped 36-Seat Air-Conditioned Lecture Rooms',
  },
  {
    src: '/assets/coaching/classroom.jpg',
    alt: 'Faculty explaining physics derivations on board',
    caption: 'Interactive Concept Derivation & Board Alignment',
  },
  {
    src: '/assets/coaching/library-study.jpg',
    alt: 'Quiet supervised study desk with printed NCERT modules',
    caption: 'Supervised Silent Reading Hall & Printed Modules',
  },
  {
    src: '/assets/coaching/mentorship.jpg',
    alt: 'One-on-one doubt clearing session with subject mentor',
    caption: 'Daily Afternoon 1-on-1 Doubt Clearing Booths',
  },
];

const PARENT_BADGES = [
  'Weekly WhatsApp Progress Reports',
  'CCTV-Monitored Campus',
  'Printed NCERT & PYQ Modules Included',
  'Bi-Weekly Parent Mentorship Reviews',
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

export function CoachingHomeClient() {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('All');

  const filteredCourses =
    selectedTrack === 'All'
      ? COACHING_DATA.courses
      : COACHING_DATA.courses.filter((c) => c.track === selectedTrack);

  const brochureHref = buildWhatsAppLink(
    COACHING_DATA.whatsappNumber,
    'Hello Aura Academy, please share the 2026 fee structure brochure and free demo class timings.',
  );

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${COACHING_DATA.brand}, ${COACHING_DATA.address}`,
  )}`;

  return (
    <div className="bg-[#F8FAFC] text-[#0F1E36]">
      {/* 1. High-Clarity Split Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#15468A]/20 bg-[#15468A]/5 px-3.5 py-1.5 text-xs font-bold text-[#15468A]">
              <MapPin size={13} aria-hidden="true" />
              <span>
                {COACHING_DATA.neighborhood}, {COACHING_DATA.city} · Max 36
                Students / Batch
              </span>
            </div>

            <h1 className="mt-5 font-[family-name:var(--font-coaching-display)] text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.08] font-extrabold tracking-tight text-[#0F1E36]">
              Small-batch JEE, NEET &amp; Foundation coaching built on{' '}
              <span className="text-[#15468A]">individual mentorship</span>.
            </h1>

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#4A5B73] sm:text-lg">
              No overcrowded 150-student halls. Every learner gets bi-weekly
              diagnostic error audits, senior faculty doubt booths, and
              transparent fees starting from{' '}
              <strong className="font-bold text-[#0F1E36]">
                ₹58,000/year
              </strong>{' '}
              with 0% EMI options.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#counselling"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#15468A] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F1E36]"
              >
                <span>Book Free Demo Class</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={brochureHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#15468A]/25 bg-white px-5 py-3 text-sm font-bold text-[#15468A] transition hover:bg-[#15468A]/5"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp Fee Brochure</span>
              </a>
              <a
                href={COACHING_DATA.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0F1E36] transition hover:border-[#0F1E36]"
              >
                <Phone size={15} aria-hidden="true" />
                <span>{COACHING_DATA.phoneDisplay}</span>
              </a>
            </div>

            {/* Parent Reassurance Micro-Badges */}
            <div className="mt-7 flex flex-wrap gap-2">
              {PARENT_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#4A5B73]"
                >
                  <ShieldCheck
                    size={13}
                    className="shrink-0 text-[#D97706]"
                    aria-hidden="true"
                  />
                  <span>{badge}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/assets/coaching/hero.jpg"
                  alt="Students attending a small-batch classroom lecture at Aura Academy Navrangpura"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4">
                <div>
                  <div className="flex items-center gap-1 text-[#D97706]">
                    <Star size={14} className="fill-current" aria-hidden="true" />
                    <span className="text-sm font-extrabold text-[#0F1E36]">
                      4.9 ★ Google Rating
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5B73]">
                    410+ verified parent &amp; student reviews
                  </p>
                </div>
                <span className="rounded-md bg-[#D97706]/10 px-3 py-1.5 text-xs font-bold text-[#D97706]">
                  2026–27 Open
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Metrics Bar */}
      <section className="border-b border-slate-200 bg-[#15468A] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: '4.9 ★', label: '410+ Google Reviews' },
            { value: 'Max 36', label: 'Strict Batch Size Cap' },
            { value: '12+ Yrs', label: 'Average Faculty Experience' },
            { value: '0% EMI', label: 'Flexible Quarterly / Monthly Fees' },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-[#D97706] pl-4">
              <p className="font-[family-name:var(--font-coaching-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-blue-100">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Filterable Courses & Transparent ₹ Fee Structure */}
      <section id="courses" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div {...fadeUp} className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
              Programs &amp; Transparent Fees
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-[clamp(1.85rem,3.4vw,2.85rem)] leading-tight font-extrabold text-[#0F1E36]">
              Courses structured for clarity, not cramming.
            </h2>
          </div>
          <Link
            href="/coaching/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15468A] underline underline-offset-4 hover:text-[#0F1E36]"
          >
            <span>Full syllabus directory</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Filter Pills */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter courses by exam track"
        >
          {TRACK_FILTERS.map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTrack(track)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold tracking-wide transition ${
                  active
                    ? 'bg-[#15468A] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-[#4A5B73] hover:border-[#15468A] hover:text-[#15468A]'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredCourses.map((course) => {
            const emiMonthly = Math.round(course.annualFeeInr / 12);
            return (
              <motion.article
                key={course.slug}
                {...fadeUp}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-[#15468A]/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#15468A] uppercase">
                      {course.track}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706]">
                      <Users size={13} aria-hidden="true" />
                      {course.batchCap}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[family-name:var(--font-coaching-display)] text-2xl font-bold text-[#0F1E36]">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#4A5B73]">
                    {course.targetClass} · {course.schedule}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A5B73]">
                    {course.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-[#0F1E36]">
                    {course.modules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-[#15468A]"
                          aria-hidden="true"
                        />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <span className="block text-[10px] font-bold tracking-wider text-[#4A5B73] uppercase">
                        Starting from
                      </span>
                      <span className="font-[family-name:var(--font-coaching-display)] text-2xl font-extrabold text-[#0F1E36] tabular-nums">
                        ₹{course.annualFeeInr.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-[#4A5B73]"> / year</span>
                      <span className="mt-0.5 block text-[11px] font-semibold text-[#15468A]">
                        EMI from ₹{emiMonthly.toLocaleString('en-IN')}/mo · Scholarship up to 40%
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/coaching/courses/${course.slug}`}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0F1E36] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#15468A]"
                      >
                        <span>Syllabus</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. Hall of Fame Toppers Wall */}
      <section className="border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
                Verified Hall of Fame
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-[clamp(1.8rem,3.2vw,2.75rem)] font-extrabold text-[#0F1E36]">
                Consistent ranks from classroom regulars.
              </h2>
            </div>
            <Link
              href="/coaching/results"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15468A] underline underline-offset-4"
            >
              <span>See all student outcomes</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TOPPERS.map((topper) => (
              <motion.div
                key={topper.name}
                {...fadeUp}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <div className="inline-flex items-center gap-1.5 rounded-md bg-[#D97706] px-2.5 py-1 text-xs font-extrabold text-white tabular-nums">
                  <Award size={13} aria-hidden="true" />
                  <span>{topper.badge}</span>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-coaching-display)] text-xl font-bold text-[#0F1E36]">
                  {topper.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#15468A]">
                  {topper.program}
                </p>
                <p className="mt-2 border-t border-slate-200 pt-2.5 text-xs text-[#4A5B73]">
                  {topper.highlight}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Upcoming Batch Timetable & Senior Faculty */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Batch Timetable */}
          <motion.div {...fadeUp} className="lg:col-span-6">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
              Upcoming Batch Calendar
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-3xl font-extrabold text-[#0F1E36]">
              Live seat availability
            </h2>
            <p className="mt-2 text-sm text-[#4A5B73]">
              We close each batch strictly at 36 students so every doubt is answered
              the same week.
            </p>

            <div className="mt-6 space-y-3">
              {UPCOMING_BATCHES.map((batch) => (
                <div
                  key={batch.name}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0F1E36]">
                      {batch.name}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A5B73]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} className="text-[#15468A]" aria-hidden="true" />
                        Starts {batch.starts}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} className="text-[#15468A]" aria-hidden="true" />
                        {batch.timings}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold whitespace-nowrap ${
                        batch.urgent
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {batch.seatsLeft}
                    </span>
                    <a
                      href="#counselling"
                      className="rounded-lg bg-[#15468A] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#0F1E36]"
                    >
                      Reserve
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Senior Faculty */}
          <motion.div {...fadeUp} className="lg:col-span-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
                  Senior Faculty
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-3xl font-extrabold text-[#0F1E36]">
                  Taught only by subject leads
                </h2>
              </div>
              <Link
                href="/coaching/faculty"
                className="text-xs font-bold text-[#15468A] underline underline-offset-4"
              >
                All mentors →
              </Link>
            </div>

            <div className="mt-6 space-y-4">
              {COACHING_DATA.faculty.map((member) => (
                <div
                  key={member.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={member.image}
                      alt={member.imageAlt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="font-[family-name:var(--font-coaching-display)] text-lg font-bold text-[#0F1E36]">
                        {member.name}
                      </h3>
                      <span className="rounded bg-[#15468A]/10 px-2 py-0.5 text-[11px] font-bold text-[#15468A]">
                        {member.experience}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#D97706]">
                      {member.subject}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5B73]">
                      {member.approach}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Campus Gallery */}
      <section className="border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
              Navrangpura Campus
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-[clamp(1.8rem,3.2vw,2.75rem)] font-extrabold text-[#0F1E36]">
              Focused classrooms, reading hall &amp; doubt booths.
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_GALLERY.map((item) => (
              <motion.figure
                key={item.src}
                {...fadeUp}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-semibold text-[#4A5B73]">
                  {item.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Student & Parent Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
            Student &amp; Parent Stories
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-[clamp(1.8rem,3.2vw,2.75rem)] font-extrabold text-[#0F1E36]">
            Trusted by Ahmedabad families.
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {COACHING_DATA.studentStories.map((story) => (
            <motion.blockquote
              key={story.id}
              {...fadeUp}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                  <BookOpen size={12} aria-hidden="true" />
                  <span>{story.batch}</span>
                </span>
                <p className="mt-4 text-sm leading-relaxed text-[#0F1E36]">
                  “{story.quote}”
                </p>
                <p className="mt-3 rounded-lg bg-[#F8FAFC] p-3 text-xs font-semibold text-[#15468A]">
                  Outcome: {story.outcome}
                </p>
              </div>
              <footer className="mt-4 border-t border-slate-100 pt-3 text-xs font-bold text-[#4A5B73]">
                {story.student}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* 8. Free Demo Counselling Form + Centre Location */}
      <section
        id="counselling"
        className="border-t border-slate-200 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div {...fadeUp} className="lg:col-span-6">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#D97706] uppercase">
              Visit Navrangpura Centre
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-coaching-display)] text-[clamp(1.85rem,3.3vw,2.85rem)] leading-tight font-extrabold text-[#0F1E36]">
              Attend two free demo lectures before you enrol.
            </h2>
            <p className="mt-3 max-w-[55ch] text-base leading-relaxed text-[#4A5B73]">
              Meet Prof. Siddharth Parikh or our academic counsellors with your
              child’s latest school mark-sheet for a zero-pressure diagnostic
              roadmap.
            </p>

            <div className="mt-7 space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm">
              <p className="flex items-start gap-2.5 font-medium text-[#0F1E36]">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#15468A]"
                  aria-hidden="true"
                />
                <span>{COACHING_DATA.address}</span>
              </p>
              <p className="flex items-start gap-2.5 text-[#4A5B73]">
                <Clock
                  size={17}
                  className="mt-0.5 shrink-0 text-[#15468A]"
                  aria-hidden="true"
                />
                <span>{COACHING_DATA.hours}</span>
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#15468A]/30 bg-white px-4 py-2 text-xs font-bold text-[#15468A] transition hover:bg-[#15468A] hover:text-white"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a
                  href={COACHING_DATA.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0F1E36]"
                >
                  <Phone size={13} aria-hidden="true" />
                  <span>{COACHING_DATA.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
              <h3 className="font-[family-name:var(--font-coaching-display)] text-2xl font-bold text-[#0F1E36]">
                Book Free Demo Class &amp; Counselling
              </h3>
              <p className="mt-1 mb-6 text-sm text-[#4A5B73]">
                Get batch timings, fee brochure, and scholarship test dates on WhatsApp.
              </p>

              <ShowcaseEnquiryForm
                businessName={COACHING_DATA.brand}
                whatsappNumber={COACHING_DATA.whatsappNumber}
                selectLabel="Target Course / Batch"
                options={COACHING_DATA.courses.map((c) => ({
                  label: `${c.title} (₹${c.annualFeeInr.toLocaleString('en-IN')}/yr)`,
                  value: c.title,
                }))}
                secondaryFieldLabel="Student class & preferred demo day"
                secondaryFieldPlaceholder="e.g. Entering Class 11 · This Saturday"
                submitLabel="Book Free Demo Class"
                buttonClassName="bg-[#15468A] text-white hover:bg-[#0F1E36]"
                successHeadline="Demo class request ready"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

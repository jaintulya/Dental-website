'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { COACHING_DATA } from '@/data/coaching';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface CoachingCounsellingFormProps {
  selectedCourse?: string;
  selectedBatchCode?: string;
  heading?: string;
  compact?: boolean;
}

interface FormValues {
  studentName: string;
  phone: string;
  studentClass: string;
  courseTitle: string;
  sessionMode: string;
  preferredSlot: string;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
  studentClass?: string;
  courseTitle?: string;
}

function generateRollRef(name: string, phone: string): string {
  const digits = phone.replace(/\D/g, '').slice(-4) || '0960';
  const initials =
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('')
      .slice(0, 2) || 'S9';
  return `S96-2026-${initials}-${digits}`;
}

export function CoachingCounsellingForm({
  selectedCourse,
  selectedBatchCode,
  heading = 'S96-SAT Scholarship Test & Demo Class Registration',
  compact = false,
}: CoachingCounsellingFormProps) {
  const defaultCourse = selectedCourse || COACHING_DATA.courses[0].title;

  const [values, setValues] = useState<FormValues>({
    studentName: '',
    phone: '',
    studentClass: 'Class 11 Moving',
    courseTitle: defaultCourse,
    sessionMode: 'S96-SAT Scholarship Test + Free Demo Class',
    preferredSlot: 'Next Sunday · 10:00 AM (Kota Campus)',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRoll, setSubmittedRoll] = useState<string | null>(null);
  const [prevSelectedCourse, setPrevSelectedCourse] = useState<
    string | undefined
  >(selectedCourse);

  if (selectedCourse && selectedCourse !== prevSelectedCourse) {
    setPrevSelectedCourse(selectedCourse);
    setValues((prev) => ({ ...prev, courseTitle: selectedCourse }));
  }

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.studentName.trim().length < 2) {
      nextErrors.studentName = 'Enter student full name (at least 2 characters).';
    }
    const cleanDigits = data.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10 || cleanDigits.length > 12) {
      nextErrors.phone = 'Enter a valid 10-digit parent or student mobile number.';
    }
    if (!data.studentClass) {
      nextErrors.studentClass = 'Select current academic class.';
    }
    if (!data.courseTitle) {
      nextErrors.courseTitle = 'Select target exam track.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRoll(generateRollRef(values.studentName, values.phone));
  };

  const handleReset = () => {
    setSubmittedRoll(null);
    setErrors({});
  };

  const whatsappSummary = buildWhatsAppLink(
    COACHING_DATA.brand.whatsappNumber,
    `Hello Sankhya 96 Institute, I have registered for ${values.sessionMode}. Admit Ref: ${submittedRoll ?? 'PENDING'} | Student: ${values.studentName || 'Applicant'} | Class: ${values.studentClass} | Track: ${values.courseTitle}${selectedBatchCode ? ` | Batch: ${selectedBatchCode}` : ''} | Slot: ${values.preferredSlot}. Please share the S96-SAT syllabus and Kota reporting instructions.`,
  );

  if (submittedRoll) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-2 border-[#0B192C] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C]/15 pb-3">
          <div className="flex items-center gap-2 text-[#123F7A]">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span className="font-[family-name:var(--font-coach-mono)] text-xs font-semibold tracking-[0.12em] uppercase">
              PROVISIONAL ADMIT SLIP ISSUED
            </span>
          </div>
          <span className="bg-[#FCECEB] px-2.5 py-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#A82A1C] tabular-nums">
            {submittedRoll}
          </span>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-coach-display)] text-xl font-bold text-[#0B192C]">
          Seat Logged for {values.studentName}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#445368]">
          Present this reference at Academic Block C-14, Indraprastha Industrial
          Area, Kota, or confirm instantly on WhatsApp to receive the sample
          S96-SAT question paper.
        </p>

        <dl className="mt-4 grid gap-3 border border-[#0B192C]/15 bg-[#F5F7FA] p-4 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] tracking-[0.12em] text-[#445368] uppercase">
              Examination / Sitting
            </dt>
            <dd className="mt-0.5 font-semibold text-[#0B192C]">
              {values.sessionMode}
            </dd>
          </div>
          <div>
            <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] tracking-[0.12em] text-[#445368] uppercase">
              Target Track
            </dt>
            <dd className="mt-0.5 font-semibold text-[#0B192C]">
              {values.courseTitle}
            </dd>
          </div>
          <div>
            <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] tracking-[0.12em] text-[#445368] uppercase">
              Slot &amp; Venue
            </dt>
            <dd className="mt-0.5 font-semibold text-[#0B192C]">
              {values.preferredSlot}
            </dd>
          </div>
          <div>
            <dt className="font-[family-name:var(--font-coach-mono)] text-[10px] tracking-[0.12em] text-[#445368] uppercase">
              Registered Mobile
            </dt>
            <dd className="mt-0.5 font-[family-name:var(--font-coach-mono)] font-semibold text-[#0B192C] tabular-nums">
              {values.phone}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={whatsappSummary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#123F7A] px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#0B192C]"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Confirm Slip on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#0B192C]/25 bg-white px-4 py-2.5 text-xs font-bold tracking-[0.06em] text-[#0B192C] uppercase transition-colors hover:bg-[#F5F7FA]"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Register Another</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <div className="flex items-center gap-2 font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.12em] text-[#C23424] uppercase">
          <ClipboardCheck size={14} aria-hidden="true" />
          <span>ADMISSION DESK FORM · 2026–27</span>
        </div>
        <h3
          className={`mt-1.5 font-[family-name:var(--font-coach-display)] font-bold tracking-[-0.02em] text-[#0B192C] ${
            compact ? 'text-xl' : 'text-2xl'
          }`}
        >
          {heading}
        </h3>
        {selectedBatchCode ? (
          <p className="mt-1 font-[family-name:var(--font-coach-mono)] text-xs font-semibold text-[#123F7A]">
            PRE-SELECTED BATCH: {selectedBatchCode}
          </p>
        ) : null}
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label
            htmlFor="s96-student-name"
            className="block font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#0B192C] uppercase"
          >
            Student Full Name *
          </label>
          <input
            id="s96-student-name"
            name="studentName"
            type="text"
            autoComplete="name"
            value={values.studentName}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, studentName: e.target.value }))
            }
            placeholder="e.g., Aarav Sharma"
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={
              errors.studentName ? 's96-student-name-error' : undefined
            }
            className="mt-1.5 w-full min-h-[44px] border border-[#0B192C]/25 bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#445368]/70 focus:border-[#123F7A] focus:bg-white focus:outline-none"
          />
          {errors.studentName ? (
            <p
              id="s96-student-name-error"
              role="alert"
              className="mt-1 text-xs font-semibold text-[#C23424]"
            >
              {errors.studentName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="s96-phone"
            className="block font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#0B192C] uppercase"
          >
            Parent / Student Mobile *
          </label>
          <input
            id="s96-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 's96-phone-error' : undefined}
            className="mt-1.5 w-full min-h-[44px] border border-[#0B192C]/25 bg-[#F5F7FA] px-3.5 py-2.5 font-[family-name:var(--font-coach-mono)] text-sm text-[#0B192C] tabular-nums placeholder:text-[#445368]/70 focus:border-[#123F7A] focus:bg-white focus:outline-none"
          />
          {errors.phone ? (
            <p
              id="s96-phone-error"
              role="alert"
              className="mt-1 text-xs font-semibold text-[#C23424]"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label
            htmlFor="s96-class"
            className="block font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#0B192C] uppercase"
          >
            Current Class *
          </label>
          <select
            id="s96-class"
            name="studentClass"
            value={values.studentClass}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, studentClass: e.target.value }))
            }
            className="mt-1.5 w-full min-h-[44px] border border-[#0B192C]/25 bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#123F7A] focus:bg-white focus:outline-none"
          >
            <option value="Class 9">Class 9</option>
            <option value="Class 10">Class 10</option>
            <option value="Class 11 Moving">Class 11 Moving</option>
            <option value="Class 12 Moving">Class 12 Moving</option>
            <option value="Class 12 Passed (Dropper)">
              Class 12 Passed (Dropper)
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="s96-track"
            className="block font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#0B192C] uppercase"
          >
            Target Course Track *
          </label>
          <select
            id="s96-track"
            name="courseTitle"
            value={values.courseTitle}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, courseTitle: e.target.value }))
            }
            className="mt-1.5 w-full min-h-[44px] border border-[#0B192C]/25 bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#123F7A] focus:bg-white focus:outline-none"
          >
            {COACHING_DATA.courses.map((course) => (
              <option key={course.slug} value={course.title}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label
            htmlFor="s96-mode"
            className="block font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#0B192C] uppercase"
          >
            Registration Type
          </label>
          <select
            id="s96-mode"
            name="sessionMode"
            value={values.sessionMode}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, sessionMode: e.target.value }))
            }
            className="mt-1.5 w-full min-h-[44px] border border-[#0B192C]/25 bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#123F7A] focus:bg-white focus:outline-none"
          >
            <option value="S96-SAT Scholarship Test + Free Demo Class">
              S96-SAT Scholarship Test + Demo Class
            </option>
            <option value="Free Demo Lecture Sitting (Kota Campus)">
              Free Demo Lecture Sitting (Kota Campus)
            </option>
            <option value="1-on-1 HOD Academic Counselling">
              1-on-1 HOD Academic Counselling
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="s96-slot"
            className="block font-[family-name:var(--font-coach-mono)] text-[11px] font-semibold tracking-[0.08em] text-[#0B192C] uppercase"
          >
            Preferred Sitting Slot
          </label>
          <select
            id="s96-slot"
            name="preferredSlot"
            value={values.preferredSlot}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, preferredSlot: e.target.value }))
            }
            className="mt-1.5 w-full min-h-[44px] border border-[#0B192C]/25 bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#123F7A] focus:bg-white focus:outline-none"
          >
            <option value="Next Sunday · 10:00 AM (Kota Campus)">
              Next Sunday · 10:00 AM (Kota Campus)
            </option>
            <option value="Next Sunday · 10:00 AM (Proctored Online)">
              Next Sunday · 10:00 AM (Proctored Online)
            </option>
            <option value="Weekday Demo · 04:00 PM (Block C-14)">
              Weekday Demo · 04:00 PM (Block C-14)
            </option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center bg-[#C23424] px-5 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#A6281A]"
        >
          Issue S96-SAT Admit Slip
        </button>
        <a
          href={whatsappSummary}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#123F7A] bg-white px-4 py-3 text-xs font-bold tracking-[0.06em] text-[#123F7A] uppercase transition-colors hover:bg-[#EAF0F8]"
        >
          <MessageCircle size={15} aria-hidden="true" />
          <span>WhatsApp Desk</span>
        </a>
      </div>
      <p className="font-[family-name:var(--font-coach-mono)] text-[11px] text-[#445368]">
        Zero test fee for S96-SAT. Instant merit waiver bracket (up to 90%)
        issued within 24 hours of test completion.
      </p>
    </form>
  );
}

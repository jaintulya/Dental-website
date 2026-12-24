'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageCircle, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  formatINR,
  PROTECTION_PACKAGES,
  TARMAC_BRAND,
  VEHICLE_CLASSES,
  type PackageId,
  type VehicleClassId,
} from '@/data/car-detailing';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface BookingSubmission {
  jobCardId: string;
  ownerName: string;
  phone: string;
  vehicleModel: string;
  vehicleClass: VehicleClassId;
  packageId: PackageId;
  preferredDate: string;
  notes: string;
  estimatedPrice: number;
}

interface FormErrors {
  ownerName?: string;
  phone?: string;
  vehicleModel?: string;
  preferredDate?: string;
}

function isValidVehicleClass(value: string | null): value is VehicleClassId {
  return VEHICLE_CLASSES.some((v) => v.id === value);
}

function isValidPackageId(value: string | null): value is PackageId {
  return PROTECTION_PACKAGES.some((p) => p.id === value);
}

export function BayBookingForm() {
  const searchParams = useSearchParams();
  const initialClassParam = searchParams.get('class');
  const initialPackageParam = searchParams.get('package');

  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>(
    isValidVehicleClass(initialClassParam) ? initialClassParam : 'sedan'
  );
  const [packageId, setPackageId] = useState<PackageId>(
    isValidPackageId(initialPackageParam) ? initialPackageParam : 'full-ppf'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<BookingSubmission | null>(null);

  const selectedPackage =
    PROTECTION_PACKAGES.find((p) => p.id === packageId) ?? PROTECTION_PACKAGES[2];
  const selectedVehicle =
    VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[1];
  const liveEstimate = selectedPackage.pricing[vehicleClass];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (ownerName.trim().length < 2) {
      nextErrors.ownerName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (vehicleModel.trim().length < 3) {
      nextErrors.vehicleModel = 'Specify your vehicle make, model, and paint colour.';
    }

    if (!preferredDate) {
      nextErrors.preferredDate = 'Select a preferred bay drop-off or inspection date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const suffix = digitsOnly.slice(-4) || '0491';
    setSubmission({
      jobCardId: `T91-BAY04-${suffix}`,
      ownerName: ownerName.trim(),
      phone: phone.trim(),
      vehicleModel: vehicleModel.trim(),
      vehicleClass,
      packageId,
      preferredDate,
      notes: notes.trim(),
      estimatedPrice: liveEstimate,
    });
  };

  if (submission) {
    const pkg =
      PROTECTION_PACKAGES.find((p) => p.id === submission.packageId) ?? PROTECTION_PACKAGES[0];
    const vClass =
      VEHICLE_CLASSES.find((v) => v.id === submission.vehicleClass) ?? VEHICLE_CLASSES[1];

    const whatsappMessage = [
      `Hi Micron Lab, I just generated Bay Job Card ${submission.jobCardId}.`,
      `Owner: ${submission.ownerName} (${submission.phone})`,
      `Vehicle: ${submission.vehicleModel} (${vClass.label})`,
      `Tier: ${pkg.name} — Est. ${formatINR(submission.estimatedPrice)}`,
      `Preferred Date: ${submission.preferredDate}`,
      submission.notes ? `Notes: ${submission.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = buildWhatsAppLink(TARMAC_BRAND.whatsappNumber, whatsappMessage);

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#4FE0F5]/60 bg-[#13161C] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4FE0F5] text-white">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <p className="font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.18em] uppercase text-[#F05252]">
                Bay Job Card Logged
              </p>
              <h2 className="font-[family-name:var(--font-auto-display)] text-2xl font-bold uppercase text-[#F4F5F7]">
                {submission.jobCardId}
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-white/15 bg-[#090A0D] px-3.5 py-1.5 font-[family-name:var(--font-auto-mono)] text-xs text-[#F4F5F7]">
            BAY 04 · ISO-7 QUEUED
          </span>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#090A0D] p-4">
            <dt className="font-[family-name:var(--font-auto-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9DA4B0]">
              Client &amp; Contact
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-[#F4F5F7]">{submission.ownerName}</dd>
            <dd className="mt-0.5 font-[family-name:var(--font-auto-mono)] text-xs text-[#9DA4B0]">
              {submission.phone}
            </dd>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#090A0D] p-4">
            <dt className="font-[family-name:var(--font-auto-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9DA4B0]">
              Vehicle Specification
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-[#F4F5F7]">{submission.vehicleModel}</dd>
            <dd className="mt-0.5 font-[family-name:var(--font-auto-mono)] text-xs text-[#9DA4B0]">
              {vClass.label}
            </dd>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#090A0D] p-4">
            <dt className="font-[family-name:var(--font-auto-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9DA4B0]">
              Selected Protection Tier
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-[#F4F5F7]">{pkg.name}</dd>
            <dd className="mt-0.5 font-[family-name:var(--font-auto-mono)] text-xs text-[#F05252] tabular-nums">
              Est. {formatINR(submission.estimatedPrice)} · {pkg.bayDuration}
            </dd>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#090A0D] p-4">
            <dt className="font-[family-name:var(--font-auto-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9DA4B0]">
              Preferred Bay Date &amp; Lead
            </dt>
            <dd className="mt-1.5 font-[family-name:var(--font-auto-mono)] text-sm font-medium text-[#F4F5F7]">
              {submission.preferredDate}
            </dd>
            <dd className="mt-0.5 text-xs text-[#9DA4B0]">
              Assigned: Pratik Srivastava (Bay Ops)
            </dd>
          </div>
        </dl>

        {submission.notes && (
          <div className="mt-4 rounded-xl border border-white/10 bg-[#090A0D] p-4">
            <p className="font-[family-name:var(--font-auto-mono)] text-[11px] tracking-[0.16em] uppercase text-[#9DA4B0]">
              Paint / Delivery Notes
            </p>
            <p className="mt-1 text-sm text-[#F4F5F7]">{submission.notes}</p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#4FE0F5] px-6 py-3.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#b01e1e]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Job Card on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmission(null)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090A0D] px-5 py-3.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F5F7] transition-colors hover:border-white/30"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Edit Details</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/15 bg-[#13161C] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="font-[family-name:var(--font-auto-mono)] text-[11px] font-medium tracking-[0.2em] uppercase text-[#F05252]">
            Bay 04 Intake Form
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-auto-display)] text-2xl font-bold uppercase text-[#F4F5F7]">
            Generate Bay Job Card
          </h2>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#090A0D] px-4 py-2.5 text-right">
          <p className="font-[family-name:var(--font-auto-mono)] text-[10px] tracking-[0.16em] uppercase text-[#9DA4B0]">
            Estimated Quote ({selectedVehicle.shortLabel})
          </p>
          <p className="font-[family-name:var(--font-auto-mono)] text-xl font-semibold tabular-nums text-[#F4F5F7]">
            {formatINR(liveEstimate)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Owner Name */}
        <div>
          <label
            htmlFor="t91-owner-name"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Full Name *
          </label>
          <input
            id="t91-owner-name"
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="e.g. Rohan Malhotra"
            autoComplete="name"
            aria-invalid={Boolean(errors.ownerName)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#9DA4B0]/60 focus:border-[#F05252] focus:outline-none"
          />
          {errors.ownerName && (
            <p role="alert" className="mt-1.5 text-xs text-[#F05252]">
              {errors.ownerName}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="t91-phone"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Mobile / WhatsApp *
          </label>
          <input
            id="t91-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 font-[family-name:var(--font-auto-mono)] text-sm text-[#F4F5F7] placeholder:text-[#9DA4B0]/60 focus:border-[#F05252] focus:outline-none"
          />
          {errors.phone && (
            <p role="alert" className="mt-1.5 text-xs text-[#F05252]">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Vehicle Make & Model */}
        <div className="sm:col-span-2">
          <label
            htmlFor="t91-vehicle-model"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Vehicle Make, Model &amp; Paint Colour *
          </label>
          <input
            id="t91-vehicle-model"
            type="text"
            value={vehicleModel}
            onChange={(e) => setVehicleModel(e.target.value)}
            placeholder="e.g. BMW M340i — Black Sapphire Metallic (New Delivery)"
            aria-invalid={Boolean(errors.vehicleModel)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#9DA4B0]/60 focus:border-[#F05252] focus:outline-none"
          />
          {errors.vehicleModel && (
            <p role="alert" className="mt-1.5 text-xs text-[#F05252]">
              {errors.vehicleModel}
            </p>
          )}
        </div>

        {/* Vehicle Class */}
        <div>
          <label
            htmlFor="t91-vehicle-class"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Vehicle Class
          </label>
          <select
            id="t91-vehicle-class"
            value={vehicleClass}
            onChange={(e) => setVehicleClass(e.target.value as VehicleClassId)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 text-sm text-[#F4F5F7] focus:border-[#F05252] focus:outline-none"
          >
            {VEHICLE_CLASSES.map((vClass) => (
              <option key={vClass.id} value={vClass.id} className="bg-[#090A0D] text-[#F4F5F7]">
                {vClass.label}
              </option>
            ))}
          </select>
        </div>

        {/* Protection Package */}
        <div>
          <label
            htmlFor="t91-package"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Protection Tier
          </label>
          <select
            id="t91-package"
            value={packageId}
            onChange={(e) => setPackageId(e.target.value as PackageId)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 text-sm text-[#F4F5F7] focus:border-[#F05252] focus:outline-none"
          >
            {PROTECTION_PACKAGES.map((pkg) => (
              <option key={pkg.id} value={pkg.id} className="bg-[#090A0D] text-[#F4F5F7]">
                {pkg.name} ({formatINR(pkg.pricing[vehicleClass])})
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Date */}
        <div>
          <label
            htmlFor="t91-date"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Preferred Inspection / Drop-Off Date *
          </label>
          <input
            id="t91-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 font-[family-name:var(--font-auto-mono)] text-sm text-[#F4F5F7] focus:border-[#F05252] focus:outline-none [color-scheme:dark]"
          />
          {errors.preferredDate && (
            <p role="alert" className="mt-1.5 text-xs text-[#F05252]">
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label
            htmlFor="t91-notes"
            className="block font-[family-name:var(--font-auto-mono)] text-xs tracking-[0.12em] uppercase text-[#F4F5F7]"
          >
            Paint Condition / Requests (Optional)
          </label>
          <input
            id="t91-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Matte stealth finish, showroom direct drop-off"
            className="mt-2 w-full rounded-xl border border-white/15 bg-[#090A0D] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#9DA4B0]/60 focus:border-[#F05252] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-[#9DA4B0]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#F05252]" />
          <span>Complimentary 42-point ultrasonic clearcoat reading included at intake.</span>
        </p>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#4FE0F5] px-7 py-3.5 font-[family-name:var(--font-auto-display)] text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#b01e1e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05252]"
        >
          Lock Bay 04 Job Card
        </button>
      </div>
    </form>
  );
}

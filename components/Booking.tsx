'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { bookingServiceOptions, siteConfig } from '@/data/site';
import {
  enquirySchema,
  type EnquiryFormInput,
  type EnquiryPayload,
} from '@/lib/enquiry-schema';
import { getWhatsAppHref } from '@/lib/whatsapp';
import { useClinic } from './ClinicProvider';

interface SubmittedState {
  firstName: string;
  service: string;
  phoneDisplay: string;
}

export function Booking() {
  const { selectedBookingService } = useClinic();
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormInput, unknown, EnquiryPayload>({
    resolver: zodResolver(enquirySchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      phone: '',
      service: selectedBookingService || 'Free check-up',
      preferredDate: '',
    },
  });

  // Sync service dropdown whenever user clicks a "Book this treatment" CTA
  useEffect(() => {
    if (selectedBookingService) {
      setValue('service', selectedBookingService);
    }
  }, [selectedBookingService, setValue]);

  // Set minimum selectable date on client mount (avoids SSR date mismatch)
  useEffect(() => {
    const el = dateInputRef.current;
    if (!el) return;
    const now = new Date();
    const localIso = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .split('T')[0];
    el.min = localIso;
  }, []);

  const onSubmit = async (data: EnquiryPayload) => {
    setServerError(null);

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof EnquiryPayload, string>>;
        data?: {
          firstName?: string;
          service?: string;
          phoneDisplay?: string;
        };
      } | null;

      if (!response.ok || !body?.ok) {
        if (body?.fieldErrors) {
          for (const [field, message] of Object.entries(body.fieldErrors)) {
            if (
              message &&
              (field === 'name' ||
                field === 'phone' ||
                field === 'service' ||
                field === 'preferredDate')
            ) {
              setError(field, { type: 'server', message });
            }
          }
        }
        setServerError(
          body?.error ||
            'Could not send your request right now. Please try again or call us directly.',
        );
        return;
      }

      const fallbackFirstName = data.name.trim().split(/\s+/)[0] || 'there';
      setSubmitted({
        firstName: body.data?.firstName || fallbackFirstName,
        service: body.data?.service || data.service,
        phoneDisplay: body.data?.phoneDisplay || data.phone,
      });
    } catch {
      setServerError(
        'Network error while sending your request. Please check your connection or call us directly.',
      );
    }
  };

  const handleBookAnother = () => {
    setSubmitted(null);
    setServerError(null);
    reset({
      name: '',
      phone: '',
      service: selectedBookingService || 'Free check-up',
      preferredDate: '',
    });
  };

  const { ref: registerDateRef, ...dateFieldProps } = register('preferredDate');

  return (
    <section
      id="book"
      className="section-stone-soft"
      aria-labelledby="booking-heading"
    >
      <div className="shell bk">
        <div>
          <div className="eyebrow rv">{siteConfig.bookingSection.eyebrow}</div>
          <h2 id="booking-heading" className="rv">
            {siteConfig.bookingSection.titleStart}{' '}
            <em>{siteConfig.bookingSection.titleAccent}</em>.
          </h2>
          <p className="lead rv">{siteConfig.bookingSection.lead}</p>

          <div className="ci rv">
            <div className="ci-line">
              <MapPin size={17} strokeWidth={2} aria-hidden="true" />
              <span>{siteConfig.clinic.addressFull}</span>
            </div>
            <div className="ci-line">
              <Clock size={17} strokeWidth={2} aria-hidden="true" />
              <span>{siteConfig.clinic.hoursDetail}</span>
            </div>
            <b>
              <a href={siteConfig.contact.phoneHref}>
                {siteConfig.contact.phoneDisplay}
              </a>
            </b>
            <div className="row">
              <a href={siteConfig.contact.phoneHref}>
                <Phone size={15} strokeWidth={2} aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={siteConfig.clinic.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="form rv">
          {submitted ? (
            <div className="ok" role="status" aria-live="polite">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#E7B6C3',
                  marginBottom: 10,
                  fontSize: 12,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                <CheckCircle2 size={18} strokeWidth={2} aria-hidden="true" />
                <span>Request received</span>
              </div>
              <h3>
                {siteConfig.bookingSection.successHeadingPrefix}{' '}
                {submitted.firstName}.
              </h3>
              <p>
                {siteConfig.bookingSection.successBody} We noted your interest in{' '}
                <strong style={{ color: '#F6F3ED' }}>{submitted.service}</strong>{' '}
                and will call {submitted.phoneDisplay}.
              </p>
              <button
                type="button"
                className="btn full"
                style={{
                  marginTop: 20,
                  borderColor: 'rgba(246, 243, 237, 0.45)',
                  color: '#F6F3ED',
                }}
                onClick={handleBookAnother}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              style={{ display: 'grid', gap: 16 }}
            >
              <div className="field">
                <label htmlFor="booking-name">Your name</label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-err' : undefined}
                  {...register('name')}
                />
                <div
                  id="booking-name-err"
                  className="err"
                  role={errors.name ? 'alert' : undefined}
                >
                  {errors.name?.message ?? ''}
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-phone">Phone</label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? 'booking-phone-err' : undefined
                  }
                  {...register('phone')}
                />
                <div
                  id="booking-phone-err"
                  className="err"
                  role={errors.phone ? 'alert' : undefined}
                >
                  {errors.phone?.message ?? ''}
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-service">I am interested in</label>
                <select
                  id="booking-service"
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={
                    errors.service ? 'booking-service-err' : undefined
                  }
                  {...register('service')}
                >
                  {bookingServiceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <div
                  id="booking-service-err"
                  className="err"
                  role={errors.service ? 'alert' : undefined}
                >
                  {errors.service?.message ?? ''}
                </div>
              </div>

              <div className="field">
                <label htmlFor="booking-date">Preferred date (optional)</label>
                <input
                  id="booking-date"
                  type="date"
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={
                    errors.preferredDate ? 'booking-date-err' : undefined
                  }
                  {...dateFieldProps}
                  ref={(el) => {
                    registerDateRef(el);
                    dateInputRef.current = el;
                  }}
                />
                <div
                  id="booking-date-err"
                  className="err"
                  role={errors.preferredDate ? 'alert' : undefined}
                >
                  {errors.preferredDate?.message ?? ''}
                </div>
              </div>

              {serverError ? (
                <div
                  className="err"
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    padding: '10px 12px',
                    border: '1px solid rgba(242, 184, 195, 0.45)',
                    background: 'rgba(242, 184, 195, 0.08)',
                  }}
                >
                  <AlertCircle
                    size={16}
                    strokeWidth={2}
                    style={{ flexShrink: 0, marginTop: 2 }}
                    aria-hidden="true"
                  />
                  <span>{serverError}</span>
                </div>
              ) : null}

              <button
                className="btn rose full"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.bookingSection.submittingLabel}</span>
                  </>
                ) : (
                  siteConfig.bookingSection.submitLabel
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

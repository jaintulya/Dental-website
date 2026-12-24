import { z } from 'zod';

/**
 * Normalizes a user-entered Indian phone string by stripping formatting
 * characters and optional leading +91 / 91 / 0 country/trunk prefixes.
 */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function formatIndianPhoneDisplay(digits10: string): string {
  return `+91 ${digits10.slice(0, 5)} ${digits10.slice(5)}`;
}

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhone)
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message:
        'Please enter a valid 10-digit Indian mobile number (starting with 6–9).',
    }),
  service: z
    .string()
    .trim()
    .min(1, 'Please select the service you are interested in.')
    .max(80, 'Selected service is invalid.'),
  preferredDate: z
    .string()
    .trim()
    .optional()
    .transform((val) => val || undefined)
    .refine(
      (val) => {
        if (!val) return true;
        return /^\d{4}-\d{2}-\d{2}$/.test(val) && !Number.isNaN(Date.parse(val));
      },
      { message: 'Please enter a valid preferred date.' },
    ),
  website: z.string().max(200).optional(),
});

export type EnquiryFormInput = z.input<typeof enquirySchema>;
export type EnquiryPayload = z.output<typeof enquirySchema>;

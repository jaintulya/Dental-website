import { NextResponse } from 'next/server';
import { siteConfig } from '@/data/site';
import {
  enquirySchema,
  formatIndianPhoneDisplay,
  type EnquiryPayload,
} from '@/lib/enquiry-schema';

export async function POST(request: Request) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body. Expected JSON.' },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof EnquiryPayload, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        (key === 'name' ||
          key === 'phone' ||
          key === 'service' ||
          key === 'preferredDate') &&
        !fieldErrors[key]
      ) {
        fieldErrors[key] = issue.message;
      }
    }

    const firstError =
      parsed.error.issues[0]?.message ||
      'Please check the highlighted fields and try again.';

    return NextResponse.json(
      { ok: false, error: firstError, fieldErrors },
      { status: 400 },
    );
  }

  const payload = parsed.data;
  const enquiryId = `ENQ-${Date.now().toString(36).toUpperCase()}`;
  const phoneDisplay = formatIndianPhoneDisplay(payload.phone);
  const firstName = payload.name.trim().split(/\s+/)[0] || payload.name;

  const record = {
    id: enquiryId,
    clinic: siteConfig.clinic.name,
    receivedAt: new Date().toISOString(),
    name: payload.name,
    phone: payload.phone,
    phoneDisplay,
    service: payload.service,
    preferredDate: payload.preferredDate ?? null,
  };

  console.info('[api/enquiry] New appointment enquiry received:', record);

  // TODO: Connect production notification delivery here before going live:
  //   1. Email notification (e.g. Resend, Postmark, or Nodemailer SMTP) to `siteConfig.contact.email`
  //   2. WhatsApp alert via WhatsApp Cloud API / Interakt / Twilio to `siteConfig.contact.whatsappNumber`
  //   3. Optional CRM / Google Sheets / Supabase persistence

  return NextResponse.json(
    {
      ok: true,
      id: enquiryId,
      message: 'Enquiry received.',
      data: {
        firstName,
        service: payload.service,
        phoneDisplay,
        preferredDate: payload.preferredDate ?? null,
      },
    },
    { status: 201 },
  );
}

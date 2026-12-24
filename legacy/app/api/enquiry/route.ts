import { NextResponse } from 'next/server';
import { siteConfig } from '@/data/site';
import {
  enquirySchema,
  formatIndianPhoneDisplay,
  type EnquiryPayload,
} from '@/lib/enquiry-schema';

const MAX_BODY_BYTES = 8 * 1024;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// Best-effort single-instance limiter. On multi-region serverless deployments,
// replace with Upstash Redis (@upstash/ratelimit) or Vercel Firewall WAF rules.
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const recent = (ipHits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);

  // Opportunistic pruning to keep memory bounded
  if (ipHits.size > 1_000) {
    for (const [key, timestamps] of ipHits) {
      if (timestamps.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        ipHits.delete(key);
      }
    }
  }
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const requestHost = new URL(request.url).host;
    const configuredHost = new URL(siteConfig.siteUrl).host;
    return originHost === requestHost || originHost === configuredHost;
  } catch {
    return false;
  }
}

function maskPhone(digits10: string): string {
  return `******${digits10.slice(-4)}`;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: 'Cross-origin enquiry request rejected.' },
      { status: 403 },
    );
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json(
      { ok: false, error: 'Content-Type must be application/json.' },
      { status: 415 },
    );
  }

  const now = Date.now();
  if (isRateLimited(getClientIp(request), now)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please wait a minute and try again.' },
      { status: 429, headers: { 'Retry-After': '60' } },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to read request body.' },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Request payload is too large.' },
      { status: 413 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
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
  const enquiryId = `ENQ-${now.toString(36).toUpperCase()}`;

  // Silent honeypot: bots that fill the hidden `website` field receive a benign 201
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        id: enquiryId,
        message: 'Enquiry received.',
      },
      { status: 201 },
    );
  }

  const phoneDisplay = formatIndianPhoneDisplay(payload.phone);
  const firstName = payload.name.trim().split(/\s+/)[0] || payload.name;

  // Data minimization (DPDP Act 2023): never write raw full names or phone numbers to logs.
  console.info('[api/enquiry] Validated enquiry received:', {
    id: enquiryId,
    source: siteConfig.clinic.name,
    receivedAt: new Date(now).toISOString(),
    phoneMasked: maskPhone(payload.phone),
    service: payload.service,
    hasPreferredDate: Boolean(payload.preferredDate),
  });

  // Production delivery hook (configure env vars before live intake):
  //   - Email notification via Resend / Postmark using RESEND_API_KEY + ENQUIRY_TO_EMAIL
  //   - WhatsApp Cloud API notification if business automation is enabled
  //   - Durable storage in Postgres / Supabase with retention policy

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

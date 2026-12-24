import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SPA_DATA, formatInr } from '@/data/spa';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

export const metadata: Metadata = {
  title: 'Bathhouse Retreats & Gift Folios',
  description:
    'Half-day thermal immersions, sleep sabbaticals, couples suites, and letterpress sanctuary gift folios at Neer & Clay, Sample District.',
};

export default function SpaPackagesPage() {
  return (
    <>
      <section className="bg-[#1B241E] text-[#F3EFE8] py-16 sm:py-24 border-b border-[#F3EFE8]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C98A63]">
            Curated Immersions &amp; Gifting
          </p>
          <h1 className="font-[family-name:var(--font-spa-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.08] tracking-[0.02em] uppercase text-[#F3EFE8]">
            Bathhouse Retreats &amp; Gift Folios
          </h1>
          <p className="font-[family-name:var(--font-spa-serif)] italic text-xl text-[#B9C2BA] max-w-2xl leading-relaxed">
            Extended 2 to 2.5-hour sanctuary journeys pairing Vaidya pulse consultation, herbal steam chambers, warm sesame bodywork, and unhurried courtyard tea.
          </p>
        </div>
      </section>

      <section className="bg-[#F2EDE4] text-[#1E2520] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPA_DATA.retreatPackages.map((pkg) => {
            const waHref = buildWhatsAppLink(
              SPA_DATA.whatsappNumber,
              `Namaskar Neer & Clay, I would like to enquire about "${pkg.name}" (${formatInr(pkg.priceInr)}).`
            );

            return (
              <article
                key={pkg.id}
                className="rounded-2xl border border-[#1E2520]/15 bg-[#E7E0D3]/65 p-7 sm:p-9 flex flex-col justify-between gap-8"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4 border-b border-[#1E2520]/12 pb-5">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27]">
                        Folio {pkg.code} · {pkg.durationLabel}
                      </span>
                      <h2 className="font-[family-name:var(--font-spa-display)] text-2xl sm:text-3xl text-[#1E2520]">
                        {pkg.name}
                      </h2>
                      <p className="font-[family-name:var(--font-spa-serif)] italic text-base text-[#515B53]">
                        {pkg.forWhom}
                      </p>
                    </div>
                    <p className="font-[family-name:var(--font-spa-display)] text-2xl sm:text-3xl text-[#1E2520] tabular-nums shrink-0">
                      {formatInr(pkg.priceInr)}
                    </p>
                  </div>

                  <ul className="space-y-3 text-sm text-[#1E2520]">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-[#8C4A27] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{line}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-[#515B53] border-t border-[#1E2520]/10 pt-4 leading-relaxed">
                    {pkg.note}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/spa/booking?package=${encodeURIComponent(pkg.name)}`}
                    className="inline-flex items-center justify-center rounded-full bg-[#1B241E] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F3EFE8] transition-colors hover:bg-[#8C4A27]"
                  >
                    Reserve Folio
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#8C4A27] hover:text-[#1E2520]"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

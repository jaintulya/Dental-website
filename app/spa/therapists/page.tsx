import type { Metadata } from 'next';
import Link from 'next/link';
import { SPA_DATA } from '@/data/spa';

export const metadata: Metadata = {
  title: 'Resident Practitioners',
  description:
    'Meet Lead Vaidya Dr. Lopamudra Mohanty (BAMS), Senior Hydrotherapist Subhashree Nayak, and Sanctuary Hostess Pallavi Das at Neer & Clay, Sample District.',
};

export default function SpaTherapistsPage() {
  return (
    <>
      <section className="bg-[#1B241E] text-[#F3EFE8] py-16 sm:py-24 border-b border-[#F3EFE8]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C98A63]">
            Clinical &amp; Thermal Stewardship
          </p>
          <h1 className="font-[family-name:var(--font-spa-display)] text-[clamp(2.25rem,4.5vw,3.8rem)] leading-[1.08] tracking-[0.02em] uppercase text-[#F3EFE8]">
            Resident Practitioners
          </h1>
          <p className="font-[family-name:var(--font-spa-serif)] italic text-xl text-[#B9C2BA] max-w-2xl leading-relaxed">
            Every sitting at Forest Park Botanical Lane is held by experienced Ayurvedic physicians, hydrotherapists, and sanctuary hosts dedicated to unhurried care.
          </p>
        </div>
      </section>

      <section className="bg-[#F2EDE4] text-[#1E2520] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <div className="divide-y divide-[#1E2520]/15 border-y border-[#1E2520]/15">
            {SPA_DATA.therapists.map((person, index) => (
              <article
                key={person.id}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C4A27] tabular-nums">
                    0{index + 1} · {person.credentials}
                  </span>
                  <h2 className="font-[family-name:var(--font-spa-display)] text-3xl text-[#1E2520]">
                    {person.name}
                  </h2>
                  <p className="font-[family-name:var(--font-spa-serif)] italic text-lg text-[#515B53]">
                    {person.role}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-base text-[#1E2520] leading-relaxed">{person.bio}</p>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#1E2520]/10 text-xs">
                    <div>
                      <dt className="font-bold uppercase tracking-[0.18em] text-[#8C4A27]">
                        Experience
                      </dt>
                      <dd className="mt-1 text-[#515B53]">{person.experience}</dd>
                    </div>
                    <div>
                      <dt className="font-bold uppercase tracking-[0.18em] text-[#8C4A27]">
                        Primary Focus
                      </dt>
                      <dd className="mt-1 text-[#515B53]">{person.modality}</dd>
                    </div>
                    <div>
                      <dt className="font-bold uppercase tracking-[0.18em] text-[#8C4A27]">
                        Languages
                      </dt>
                      <dd className="mt-1 text-[#515B53]">{person.languages}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-[family-name:var(--font-spa-serif)] italic text-lg text-[#515B53]">
              You may request a specific practitioner or gender preference while composing your reservation.
            </p>
            <Link
              href="/spa/booking"
              className="inline-flex items-center justify-center rounded-full bg-[#1B241E] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F3EFE8] transition-colors hover:bg-[#8C4A27]"
            >
              Reserve a Sitting
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

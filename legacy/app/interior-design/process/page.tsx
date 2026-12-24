import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_PHASES, STUDIO_TEAM } from '@/data/interior-design';

export const metadata: Metadata = {
  title: 'Turnkey Process',
  description:
    'Five-phase architectural interior workflow from laser site survey and physical material trays to fixed-BOQ execution and key handover.',
};

export default function InteriorDesignProcessPage() {
  return (
    <div className="bg-[#E6DFD3] text-[#1E1B18]">
      <section className="border-b border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            04 · Studio Process
          </p>
          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-interior-display)] text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[1.03] text-[#1E1B18]">
            Five phases from plumbline to key handover.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-[#5A534C]">
            We separate design, BOQ lock-in, and site execution into five transparent gates so you
            know what is being built, what it costs, and who signs off every week.
          </p>
        </div>
      </section>

      <section className="border-b border-[#1E1B18]/15 px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <ol className="divide-y divide-[#1E1B18]/15 border-y border-[#1E1B18]/15">
            {PROCESS_PHASES.map((phase) => (
              <li
                key={phase.indexNo}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-4">
                  <p className="tabular-nums text-[12px] font-semibold uppercase tracking-[0.22em] text-[#8A3923]">
                    Phase {phase.indexNo} · {phase.duration}
                  </p>
                  <p className="mt-2 text-[13px] text-[#5A534C]">
                    Accountable Lead: <span className="font-medium text-[#1E1B18]">{phase.lead}</span>
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h2 className="font-[family-name:var(--font-interior-display)] text-[36px] leading-[1.08] text-[#1E1B18]">
                    {phase.title}
                  </h2>
                  <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.75] text-[#5A534C]">
                    {phase.summary}
                  </p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {phase.outputs.map((output) => (
                      <div
                        key={output}
                        className="border border-[#1E1B18]/15 bg-[#F0EBE1] p-4 text-[13px] leading-snug text-[#1E1B18]"
                      >
                        {output}
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Studio Leadership */}
      <section className="bg-[#F0EBE1] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            Studio Leadership
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-interior-display)] text-[clamp(2.2rem,3.4vw,3.2rem)] leading-[1.08] text-[#1E1B18]">
            The principals overseeing your site.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STUDIO_TEAM.map((member) => (
              <div
                key={member.name}
                className="flex flex-col justify-between border border-[#1E1B18]/15 bg-[#E6DFD3] p-6"
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A3923]">
                    {member.role}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-interior-display)] text-[32px] leading-[1.1] text-[#1E1B18]">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] font-medium text-[#5A534C]">
                    {member.credential}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.7] text-[#5A534C]">{member.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/interior-design/contact"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#8A3923] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F0EBE1] transition-colors hover:bg-[#732F1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]"
            >
              <span>Book a Shankar Nagar Walkthrough</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

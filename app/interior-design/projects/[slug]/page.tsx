import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { MONOGRAPH_PROJECTS, STUDIO_INFO } from '@/data/interior-design';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MONOGRAPH_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = MONOGRAPH_PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return { title: 'Monograph Not Found' };
  }
  return {
    title: `${project.title} (${project.location})`,
    description: project.brief,
  };
}

export default async function InteriorDesignProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIndex = MONOGRAPH_PROJECTS.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) notFound();

  const project = MONOGRAPH_PROJECTS[currentIndex];
  const nextProject = MONOGRAPH_PROJECTS[(currentIndex + 1) % MONOGRAPH_PROJECTS.length];

  const inquiryWhatsApp = buildWhatsAppLink(
    STUDIO_INFO.whatsappNumber,
    `Hello ${STUDIO_INFO.brand}, I viewed your "${project.title}" (${project.location}) monograph and would like to discuss a similar commission.`
  );

  return (
    <article className="bg-[#E6DFD3] text-[#1E1B18]">
      {/* Header Monograph Band */}
      <section className="border-b border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-[1240px]">
          <Link
            href="/interior-design/projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-[#5A534C] transition-colors hover:text-[#8A3923] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3923]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Works</span>
          </Link>

          <p className="mt-6 tabular-nums text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            {project.plateLabel}
          </p>

          <h1 className="mt-3 max-w-[18ch] font-[family-name:var(--font-interior-display)] text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.03] text-[#1E1B18]">
            {project.title}
          </h1>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[#1E1B18]/15 py-6 sm:grid-cols-4">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                Location
              </dt>
              <dd className="mt-1.5 text-[15px] font-medium text-[#1E1B18]">{project.location}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                Carpet Area
              </dt>
              <dd className="mt-1.5 tabular-nums text-[15px] font-medium text-[#1E1B18]">
                {project.areaSqFt}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                Execution Window
              </dt>
              <dd className="mt-1.5 tabular-nums text-[15px] font-medium text-[#1E1B18]">
                {project.duration}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                Turnkey Budget Band
              </dt>
              <dd className="mt-1.5 tabular-nums text-[15px] font-medium text-[#8A3923]">
                {project.budgetBand}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Architectural Plate */}
      <section aria-label="Monograph plate photograph" className="mx-auto max-w-[1240px] px-6 pt-10 sm:px-10 lg:px-14">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1E1B18]/15 bg-[#1E1B18]/10">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 1180px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Spatial Brief & Architectural Concept */}
      <section className="mx-auto max-w-[1240px] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
              01 · Spatial Brief
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-interior-display)] text-[34px] leading-[1.1] text-[#1E1B18]">
              Site constraints &amp; client context.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.75] text-[#5A534C]">
              {project.brief}
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
              02 · Architectural Response
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-interior-display)] text-[34px] leading-[1.1] text-[#1E1B18]">
              Volume, shade &amp; tactile calm.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.75] text-[#5A534C]">
              {project.spatialConcept}
            </p>
          </div>
        </div>
      </section>

      {/* Zone-by-Zone Material Schedule */}
      <section className="border-t border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1240px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
            03 · Material Schedule
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-interior-display)] text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] text-[#1E1B18]">
            Zone-by-zone finish specification.
          </h2>

          <div className="mt-9 overflow-x-auto border border-[#1E1B18]/15">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1E1B18]/15 bg-[#E6DFD3]">
                  <th className="px-5 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                    Spatial Zone
                  </th>
                  <th className="px-5 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                    Primary Material
                  </th>
                  <th className="px-5 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5A534C]">
                    Finish &amp; Joinery Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E1B18]/15 bg-[#F0EBE1]">
                {project.materialSchedule.map((row) => (
                  <tr key={row.zone}>
                    <td className="px-5 py-4 text-[14px] font-medium text-[#1E1B18]">{row.zone}</td>
                    <td className="px-5 py-4 text-[14px] font-medium text-[#8A3923]">
                      {row.material}
                    </td>
                    <td className="px-5 py-4 text-[14px] leading-relaxed text-[#5A534C]">
                      {row.finishSpec}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Execution Timeline & Deliverables */}
      <section className="border-t border-[#1E1B18]/15 px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
              04 · Execution Timeline
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-interior-display)] text-[34px] leading-[1.1] text-[#1E1B18]">
              Site sequence &amp; milestones.
            </h2>

            <ol className="mt-8 divide-y divide-[#1E1B18]/15 border-y border-[#1E1B18]/15">
              {project.timelineBreakdown.map((step) => (
                <li key={step.stage} className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                  <div className="sm:col-span-5">
                    <p className="text-[14px] font-medium text-[#1E1B18]">{step.stage}</p>
                    <p className="mt-0.5 tabular-nums text-[12px] uppercase tracking-[0.14em] text-[#8A3923]">
                      {step.window}
                    </p>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#5A534C] sm:col-span-7">
                    {step.milestone}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#1E1B18]/15 bg-[#F0EBE1] p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
                05 · Scope Deliverables
              </p>
              <ul className="mt-5 space-y-3.5 text-[14px] leading-relaxed text-[#1E1B18]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8A3923]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-3 border-t border-[#1E1B18]/15 pt-6">
                <p className="text-[13px] text-[#5A534C]">
                  Commissioning a Sample District residence or chamber with a similar material palette?
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/interior-design/contact"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#8A3923] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F0EBE1] transition-colors hover:bg-[#732F1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]"
                  >
                    <span>Estimate Your Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={inquiryWhatsApp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#1E1B18]/35 bg-[#E6DFD3] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-[#1E1B18] transition-colors hover:bg-[#1E1B18] hover:text-[#F0EBE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3923]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Discuss on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Monograph */}
      <section className="border-t border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-14 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5A534C]">
              Next Monograph · {nextProject.indexNo}
            </p>
            <p className="mt-1 font-[family-name:var(--font-interior-display)] text-[32px] leading-[1.1] text-[#1E1B18]">
              {nextProject.title}
            </p>
          </div>
          <Link
            href={`/interior-design/projects/${nextProject.slug}`}
            className="inline-flex min-h-[46px] items-center gap-2 border border-[#1E1B18]/35 bg-[#E6DFD3] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#1E1B18] transition-colors hover:bg-[#1E1B18] hover:text-[#F0EBE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A3923]"
          >
            <span>Open Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { INTERIORS_DATA } from '@/data/interiors';
import { ShowcaseEnquiryForm } from '@/components/shared/ShowcaseEnquiryForm';

export function generateStaticParams() {
  return INTERIORS_DATA.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = INTERIORS_DATA.projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} | Aura Interiors`,
    description: project.brief,
  };
}

export default async function InteriorProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = INTERIORS_DATA.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/interior-design/projects"
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A65338] uppercase hover:underline"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>All Commissions</span>
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-wider text-[#A65338] uppercase">
            {project.category} · {project.location} · {project.areaSqFt}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-interiors-serif)] text-5xl text-[#1F1B18] sm:text-6xl">
            {project.title}
          </h1>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden border border-[#1F1B18]/12 bg-[#E7E0D7]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-6 border-y border-[#1F1B18]/12 py-6">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-[#A65338] uppercase">
                Client Brief
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#1F1B18]">
                {project.brief}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-[#A65338] uppercase">
                Architectural Response
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#6B625A]">
                {project.spatialConcept}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#A65338] uppercase">
                Palette Selected
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#1F1B18]">
                {project.materialsUsed.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <Check
                      size={15}
                      className="mt-0.5 shrink-0 text-[#5C6B5B]"
                      aria-hidden="true"
                    />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#A65338] uppercase">
                Studio Scope
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#1F1B18]">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <Check
                      size={15}
                      className="mt-0.5 shrink-0 text-[#5C6B5B]"
                      aria-hidden="true"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 border border-[#1F1B18]/12 bg-[#FAF8F5] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-[#A65338] uppercase">
              Consult Studio Team
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-interiors-serif)] text-3xl text-[#1F1B18]">
              Inquire About Similar Scale
            </h2>
            <div className="mt-6">
              <ShowcaseEnquiryForm
                businessName={INTERIORS_DATA.brand}
                whatsappNumber={INTERIORS_DATA.whatsappNumber}
                submitLabel="Request Studio Consultation"
                selectLabel="Project Scope"
                options={[
                  { label: `Similar to ${project.title}`, value: project.title },
                  {
                    label: 'Full Turnkey Residence',
                    value: 'Full Turnkey Residence',
                  },
                  { label: 'Boutique Workplace', value: 'Boutique Workplace' },
                ]}
                secondaryFieldLabel="Carpet Area & City Location"
                secondaryFieldPlaceholder="e.g. 4,000 sq.ft. · Thaltej"
                theme="light"
                buttonClassName="bg-[#A65338] text-[#FAF8F5] hover:bg-[#8B432B] uppercase tracking-[0.14em] text-xs font-semibold rounded-none"
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

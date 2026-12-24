import type { Metadata } from 'next';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { STUDIO_INFO } from '@/data/interior-design';
import { CommissionEstimatorForm } from '@/components/interior-design/CommissionEstimatorForm';

export const metadata: Metadata = {
  title: 'Enquire & Commission',
  description:
    'Estimate your turnkey interior budget and book a studio walkthrough at Mitti & Line, Studio 04, Shankar Nagar Square, Sample District.',
};

export default function InteriorDesignContactPage() {
  return (
    <div className="bg-[#E6DFD3] text-[#1E1B18]">
      <section className="border-b border-[#1E1B18]/15 bg-[#F0EBE1] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8A3923]">
            05 · Enquire &amp; Walkthrough
          </p>
          <h1 className="mt-3 max-w-[16ch] font-[family-name:var(--font-interior-display)] text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[1.03] text-[#1E1B18]">
            Commission a studio walkthrough.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-[#5A534C]">
            Bring your floor plan or site measurements to our Shankar Nagar Square material studio.
            Use the estimator below to preview an indicative turnkey budget and timeline before we
            meet.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div className="border border-[#1E1B18]/15 bg-[#F0EBE1] p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A3923]">
                Sample District Practice Desk
              </p>

              <div className="mt-6 space-y-5 text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A3923]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1E1B18]">Studio Address</p>
                    <p className="mt-1 leading-relaxed text-[#5A534C]">{STUDIO_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8A3923]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1E1B18]">Telephone &amp; WhatsApp</p>
                    <p className="mt-1 text-[#5A534C]">
                      <a
                        href={STUDIO_INFO.phoneHref}
                        className="underline decoration-[#1E1B18]/30 underline-offset-4 hover:text-[#8A3923]"
                      >
                        {STUDIO_INFO.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8A3923]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1E1B18]">Studio Email</p>
                    <p className="mt-1 text-[#5A534C]">
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="underline decoration-[#1E1B18]/30 underline-offset-4 hover:text-[#8A3923]"
                      >
                        {STUDIO_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8A3923]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1E1B18]">Hours</p>
                    <p className="mt-1 leading-relaxed text-[#5A534C]">{STUDIO_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <CommissionEstimatorForm />
          </div>
        </div>
      </section>
    </div>
  );
}

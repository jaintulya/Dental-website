import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';

export const metadata: Metadata = {
  title: 'Coaching Roster',
  description:
    'Meet Loha 14 Barbell Club Head Coach Vikramaditya Tomar (CSCS, National Strength Official), Megha Solanki, and Kabir Chauhan (Sample Demo).',
};

export default function GymTrainersPage() {
  const leadCoach = GYM_DATA.coaches[0];
  const otherCoaches = GYM_DATA.coaches.slice(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <header className="border-b border-[#F4F3EE]/14 pb-10">
        <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
          {'05 // COACHING ROSTER'}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.92] tracking-[0.02em] text-[#F4F3EE] uppercase">
          LED BY STRENGTH SPECIALISTS
        </h1>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#9EA3AE] sm:text-[16px]">
          No weekend-certified sales trainers. Every coach on the Bay 14 floor holds accredited
          strength, rehab, or athletic conditioning credentials and coaches live bays daily.
        </p>
      </header>

      {/* Head Coach Feature */}
      <section aria-label="Head Coach" className="mt-12 grid border border-[#F4F3EE]/14 bg-[#141518] lg:grid-cols-12">
        <div className="relative aspect-[4/5] lg:col-span-5 lg:aspect-auto">
          <Image
            src={leadCoach.image}
            alt={leadCoach.imageAlt}
            fill
            preload
            sizes="(max-width: 1024px) 94vw, 40vw"
            className="object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
          <div>
            <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
              COACH {leadCoach.index} · {leadCoach.experience}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-gym-display)] text-4xl tracking-[0.03em] text-[#F4F3EE] uppercase sm:text-5xl">
              {leadCoach.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#9EA3AE]">{leadCoach.role}</p>

            <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[#F4F3EE]/85">
              {leadCoach.bio}
            </p>

            <div className="mt-6 grid gap-4 border-y border-[#F4F3EE]/12 py-5 sm:grid-cols-2">
              <div>
                <p className="font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase">
                  SPECIALIZATION
                </p>
                <p className="mt-1 text-sm text-[#F4F3EE]">{leadCoach.specialization}</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-gym-mono)] text-[10px] tracking-[0.16em] text-[#9EA3AE] uppercase">
                  FLOOR HOURS
                </p>
                <p className="mt-1 font-[family-name:var(--font-gym-mono)] text-xs text-[#FF521B]">
                  {leadCoach.floorHours}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {leadCoach.credentials.split(' · ').map((cred) => (
                <span
                  key={cred}
                  className="border border-[#FF521B]/40 bg-[#09090B] px-3 py-1 font-[family-name:var(--font-gym-mono)] text-[11px] text-[#FF521B] uppercase"
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/gym/contact?plan=1-on-1%20Personal%20Training"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#FF521B] px-5 py-3 font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.14em] text-[#09090B] uppercase transition-colors hover:bg-[#ff6938]"
            >
              <span>Book Assessment with Vikramaditya</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Supporting Coaches */}
      <section aria-label="Floor Coaches" className="mt-8 grid gap-6 md:grid-cols-2">
        {otherCoaches.map((coach) => (
          <article
            key={coach.id}
            className="flex flex-col justify-between border border-[#F4F3EE]/14 bg-[#09090B] p-6 sm:p-8"
          >
            <div>
              <p className="font-[family-name:var(--font-gym-mono)] text-xs font-semibold tracking-[0.16em] text-[#FF521B] uppercase">
                COACH {coach.index} · {coach.experience}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-gym-display)] text-3xl tracking-[0.03em] text-[#F4F3EE] uppercase">
                {coach.name}
              </h2>
              <p className="mt-1 text-sm text-[#9EA3AE]">{coach.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F3EE]/85">{coach.bio}</p>

              <div className="mt-5 space-y-2 border-t border-[#F4F3EE]/12 pt-4 text-xs">
                <p className="text-[#9EA3AE]">
                  <span className="font-[family-name:var(--font-gym-mono)] text-[#F4F3EE] uppercase">
                    FOCUS:{' '}
                  </span>
                  {coach.specialization}
                </p>
                <p className="font-[family-name:var(--font-gym-mono)] text-[#FF521B]">
                  {coach.floorHours}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {coach.credentials.split(' · ').map((cred) => (
                <span
                  key={cred}
                  className="border border-[#F4F3EE]/16 bg-[#141518] px-2.5 py-1 font-[family-name:var(--font-gym-mono)] text-[10px] text-[#F4F3EE] uppercase"
                >
                  {cred}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

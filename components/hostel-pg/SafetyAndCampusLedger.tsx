import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import { HOSTEL_DATA } from '@/data/hostel-pg';

export function SafetyAndCampusLedger({
  showCampusLedger = true,
  showTeam = true,
}: {
  showCampusLedger?: boolean;
  showTeam?: boolean;
}) {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Parent Safety & Biometric Checklist */}
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
            <ShieldCheck size={14} aria-hidden="true" />
            Parent Peace-of-Mind Protocol
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#171A19]">
            Parent Safety &amp; Biometric Checklist
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOSTEL_DATA.parentSafetyChecklist.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DED8CC] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <CheckCircle2 size={18} className="shrink-0 text-[#0C6158]" aria-hidden="true" />
                    <span className="rounded-full bg-[#E6F2F0] px-2.5 py-0.5 text-[11px] font-bold text-[#0C6158]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-hostel-display)] text-base font-bold text-[#171A19]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525856]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* On-Site Care Team Accountability */}
        {showTeam && (
          <div className="mt-12 rounded-2xl border border-[#DED8CC] bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-[#0C6158] uppercase">
                  <Users size={14} aria-hidden="true" />
                  Named On-Site Accountability
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-hostel-display)] text-xl font-bold text-[#171A19]">
                  Meet the People Looking After Your Ward
                </h3>
              </div>
              <a
                href={HOSTEL_DATA.brand.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#F4F1EA] px-4 text-xs font-bold text-[#0C6158] transition-colors hover:bg-[#0C6158] hover:text-white"
              >
                Call Resident Warden Desk: {HOSTEL_DATA.brand.phoneDisplay}
              </a>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {HOSTEL_DATA.team.map((member) => (
                <div
                  key={member.name}
                  className="rounded-xl border border-[#EAE5DA] bg-[#F4F1EA]/70 p-4"
                >
                  <p className="text-xs font-bold text-[#0C6158] uppercase">{member.role}</p>
                  <p className="mt-1 font-[family-name:var(--font-hostel-display)] text-lg font-bold text-[#171A19]">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#9A4A06]">{member.shift}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#525856]">{member.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Campus Distance Ledger */}
        {showCampusLedger && (
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
                  <MapPin size={14} aria-hidden="true" />
                  Sector C · Sample Commute Times
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(1.65rem,2.8vw,2.35rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#171A19]">
                  Campus Distance Ledger
                </h2>
              </div>
              <Link
                href="/hostel-pg/location"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0C6158] underline-offset-4 hover:underline"
              >
                <span>View Full Transit &amp; Neighborhood Guide</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-[#DED8CC] bg-white">
              <div className="divide-y divide-[#EAE5DA]">
                {HOSTEL_DATA.campusDistances.map((place) => (
                  <div
                    key={place.landmark}
                    className="grid gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-5">
                      <p className="font-[family-name:var(--font-hostel-display)] text-sm font-bold text-[#171A19] sm:text-base">
                        {place.landmark}
                      </p>
                      <p className="text-xs font-medium text-[#525856]">{place.category}</p>
                    </div>
                    <div className="flex items-center gap-2 sm:col-span-3">
                      <span className="rounded-lg bg-[#E6F2F0] px-2.5 py-1 text-xs font-bold text-[#0C6158] tabular-nums">
                        {place.distanceKm}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#9A4A06] tabular-nums">
                        <Clock size={12} aria-hidden="true" />
                        {place.commuteTime}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#525856] sm:col-span-4">
                      {place.transitNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

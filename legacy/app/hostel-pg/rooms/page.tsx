import type { Metadata } from 'next';
import { RoomFeeCalculator } from '@/components/hostel-pg/RoomFeeCalculator';
import { HOSTEL_DATA } from '@/data/hostel-pg';

export const metadata: Metadata = {
  title: 'Rooms & Semester Fee Calculator',
  description:
    'Compare Single Private Study, Sunlit Twin Sharing, and Value Triple Sharing rooms at Kamra 22 in Sector C, Sample District with transparent monthly and semester rent.',
};

export default function HostelRoomsPage() {
  return (
    <div className="bg-[#F4F1EA]">
      <section className="border-b border-[#DED8CC] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
            Block A (Boys) &amp; Block B (Girls)
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#171A19]">
            Sunlit Rooms &amp; All-Inclusive Plans
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525856] sm:text-base">
            Every room at {HOSTEL_DATA.brand.name} includes 4 fresh home-style meals, 200 Mbps
            fiber Wi-Fi, twice-weekly laundry, daily housekeeping, and zero brokerage.
          </p>
        </div>
      </section>

      <RoomFeeCalculator showRoomCards />
    </div>
  );
}

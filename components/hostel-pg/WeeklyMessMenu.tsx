'use client';

import { useState } from 'react';
import { Coffee, Flame, Moon, Sun, Utensils } from 'lucide-react';
import { HOSTEL_DATA, type DayKey } from '@/data/hostel-pg';
import { RoomPlateReveal } from '@/components/hostel-pg/RoomPlateReveal';

export function WeeklyMessMenu() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Mon');
  const activeMenu =
    HOSTEL_DATA.weeklyMessMenu.find((m) => m.day === selectedDay) ??
    HOSTEL_DATA.weeklyMessMenu[0];

  const meals = [
    {
      label: 'Breakfast',
      time: '7:30 AM – 9:30 AM',
      items: activeMenu.breakfast,
      icon: Sun,
    },
    {
      label: 'Lunch & College Tiffin',
      time: '12:30 PM – 2:30 PM',
      items: activeMenu.lunch,
      icon: Utensils,
    },
    {
      label: 'Evening Chai & Snacks',
      time: '5:15 PM – 6:15 PM',
      items: activeMenu.eveningChai,
      icon: Coffee,
    },
    {
      label: 'Hot Dinner',
      time: '8:00 PM – 9:30 PM',
      items: activeMenu.dinner,
      icon: Moon,
    },
  ];

  return (
    <section id="mess-menu" className="border-y border-[#DED8CC] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Cols: Editorial Story & Dining Lounge Photo */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#0C6158] uppercase">
              <Flame size={14} aria-hidden="true" />
              In-House Vegetarian Kitchen
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-hostel-display)] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#171A19]">
              7-Day Home-Style Mess Menu
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525856]">
              Cooked fresh in our sunlit courtyard kitchen by Head Cook{' '}
              <strong className="text-[#171A19]">Shankar Bhai</strong> — zero catering contractors,
              zero reheated oil, and packed morning tiffins for 8:00 AM campus &amp; coaching buses.
            </p>

            <div className="mt-6">
              <RoomPlateReveal
                src={HOSTEL_DATA.brand.diningImage}
                alt={HOSTEL_DATA.brand.diningImageAlt}
                sizes="(max-width: 1024px) 94vw, 40vw"
                badge="Open Kitchen · Parents Can Taste Anytime"
              />
            </div>

            <div className="mt-4 rounded-xl border border-[#DED8CC] bg-[#F4F1EA] p-4 text-xs leading-relaxed text-[#171A19]">
              <strong>Sunday Special &amp; Sick-Day Care:</strong> Fresh Paneer &amp; sweet dish
              every Sunday lunch, plus light moong khichdi and warm milk delivered to the room if a
              student is unwell.
            </div>
          </div>

          {/* Right 7 Cols: Interactive Day Switcher & 4-Meal Grid */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Select day of week for mess menu"
              className="grid grid-cols-7 gap-1.5 rounded-2xl border border-[#DED8CC] bg-[#F4F1EA] p-1.5"
            >
              {HOSTEL_DATA.weeklyMessMenu.map((entry) => {
                const active = entry.day === selectedDay;
                return (
                  <button
                    key={entry.day}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDay(entry.day)}
                    className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6158] sm:text-sm ${
                      active
                        ? 'bg-[#0C6158] text-white shadow-xs'
                        : 'text-[#171A19] hover:bg-white'
                    }`}
                  >
                    {entry.day}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-hostel-display)] text-xl font-bold text-[#171A19]">
                {activeMenu.fullDay} Plate Schedule
              </h3>
              <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#9A4A06]">
                Included in Rent
              </span>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              {meals.map((meal) => {
                const Icon = meal.icon;
                return (
                  <div
                    key={meal.label}
                    className="rounded-2xl border border-[#DED8CC] bg-[#F4F1EA]/70 p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#0C6158] uppercase">
                        <Icon size={15} aria-hidden="true" />
                        {meal.label}
                      </span>
                      <span className="text-[11px] font-semibold text-[#525856] tabular-nums">
                        {meal.time}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed font-semibold text-[#171A19]">
                      {meal.items}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

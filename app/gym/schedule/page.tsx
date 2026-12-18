'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Flame, Users } from 'lucide-react';
import { GYM_DATA } from '@/data/gym';

const DAYS = ['All', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export default function GymSchedulePage() {
  const [selectedDay, setSelectedDay] = useState<(typeof DAYS)[number]>('All');

  const slots =
    selectedDay === 'All'
      ? GYM_DATA.schedule
      : GYM_DATA.schedule.filter((s) => s.day === selectedDay);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.22em] text-[#C8F135] uppercase">
            04 / Weekly Floor Calendar
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-gym-display)] text-5xl text-white sm:text-7xl">
            SMALL-GROUP TIMETABLE
          </h1>
          <p className="mt-3 max-w-xl text-sm text-neutral-300">
            Strict studio class cap: 10 lifters maximum per batch so every rack
            and sled lane moves smoothly.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DAYS.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`min-h-[42px] px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase transition ${
                selectedDay === day
                  ? 'bg-[#C8F135] text-[#09090B]'
                  : 'border border-white/20 text-neutral-300 hover:border-white'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="grid gap-4 py-5 md:grid-cols-12 md:items-center"
          >
            <div className="flex items-center gap-3 md:col-span-3">
              <span className="bg-white/10 px-2.5 py-1 font-mono text-xs font-bold text-[#C8F135] uppercase">
                {slot.day}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-sm font-semibold text-white">
                <Calendar size={14} className="text-neutral-400" />
                {slot.time}
              </span>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-base font-bold text-white">
                {slot.className}
              </h2>
              <p className="font-mono text-xs text-neutral-400">
                Coach: {slot.coach}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:col-span-3">
              <span className="border border-white/15 px-2.5 py-1 font-mono text-[11px] text-neutral-300 uppercase">
                {slot.track}
              </span>
              <span className="flex items-center gap-1 font-mono text-[11px] text-neutral-400">
                <Flame size={12} className="text-[#C8F135]" />
                {slot.intensity}
              </span>
              <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                <Users size={12} />
                {slot.spotsLeft} spots left
              </span>
            </div>

            <div className="md:col-span-2 md:text-right">
              <Link
                href="/gym/contact"
                className="inline-flex min-h-[40px] items-center justify-center bg-[#C8F135] px-4 py-2 text-xs font-extrabold tracking-wider text-[#09090B] uppercase hover:bg-white"
              >
                Book Spot
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

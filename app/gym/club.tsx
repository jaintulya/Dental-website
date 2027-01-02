"use client";
/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- responsive artwork and document-specific static CSP */
import { Pic } from "@/studio/ui";
import fallback from "./fallback.json";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import {
  Dumbbell,
  PersonStanding,
  Footprints,
  Clock3,
  Signal,
  CalendarDays,
  CircleArrowRight,
} from "lucide-react";
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  times = ["07:00", "12:30", "18:00"];
export const sessions = [
  ["Rack basics", 0, 0],
  ["Sled sprint", 1, 1],
  ["Mobility flow", 2, 0],
  ["Barbell power", 0, 1],
  ["Rope intervals", 1, 1],
  ["Hip mobility", 2, 0],
] as const;
export const classes = days.map((day, d) =>
  times.map((time, i) => {
    const [name, group, level] = sessions[(d + i) % 6];
    return { name, group, level, day, time };
  }),
);
export const programs = [
  {
    name: "Strength",
    icon: Dumbbell,
    desc: "Build a stronger squat, press and deadlift with coached sets and time to recover.",
    duration: 60,
    level: "All levels",
    coach: "Strength coach",
  },
  {
    name: "Conditioning",
    icon: Footprints,
    desc: "Pair short sled pushes with rope intervals. Your coach sets the pace and rest periods.",
    duration: 45,
    level: "Intermediate",
    coach: "Conditioning coach",
  },
  {
    name: "Mobility",
    icon: PersonStanding,
    desc: "Move through guided hip, shoulder and ankle drills before putting them to work under a light load.",
    duration: 30,
    level: "Starter",
    coach: "Movement coach",
  },
];
export function Plate({ pick }: { pick?: React.Ref<(index: number) => void> }) {
  const [turn, setTurn] = useState(0);
  const track = useRef<HTMLElement>(null);
  const active = ((turn % 3) + 3) % 3,
    info = programs[active];
  useEffect(() => {
    const root = track.current!,
      travel = root.querySelector<HTMLElement>(".programTravel")!;
    let frame = 0;
    // Three resting positions share a single native scroll range with the buttons.
    function sample() {
      frame = 0;
      const span = travel.offsetHeight;
      if (!span) return;
      const top = root.getBoundingClientRect().top;
      const stage = Math.max(0, Math.min(2, Math.round((-top * 2) / span)));
      setTurn((current) => current + (((stage - (current % 3) + 4) % 3) - 1));
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(sample);
    }
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    const measure = new ResizeObserver(queue);
    measure.observe(travel);
    return () => {
      measure.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
    };
  }, []);
  function choose(i: number) {
    setTurn((current) => current + (((i - (current % 3) + 4) % 3) - 1));
    const root = track.current!,
      span = root.querySelector<HTMLElement>(".programTravel")!.offsetHeight;
    if (span)
      window.scrollBy({
        top: root.getBoundingClientRect().top + (span * i) / 2,
        behavior: "instant",
      });
  }
  useImperativeHandle(pick, () => (index) => {
    const root = track.current!;
    root.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: "instant" });
    choose(index);
  });
  return (
    <section
      tabIndex={-1}
      ref={track}
      id="programs"
      className="programTrack"
      aria-label="Training programs"
    >
      <div className="programScreen">
        <div className="iron">
          <div className="ironTitle">
            <small>0{active + 1}</small>
            <h2>
              Training
              <br />
              Programs
            </h2>
            <p>Scroll or tap the plate to explore each program.</p>
          </div>
          <div
            className="machine"
            role="group"
            aria-label="Select a training program"
          >
            <div className="plateRotor">
              <div
                className="wheel"
                style={{ transform: "rotate(" + -turn * 120 + "deg)" }}
              >
                <img
                  src="/art/cp-plate840.webp"
                  alt=""
                  width="840"
                  height="840"
                />
                {programs.map(({ name, icon: Icon }, i) => (
                  <div
                    className="spoke"
                    key={name}
                    style={{ transform: "rotate(" + i * 120 + "deg)" }}
                  >
                    <button
                      aria-pressed={active === i}
                      style={{
                        transform: "rotate(" + (turn - i) * 120 + "deg)",
                      }}
                      onClick={() => choose(i)}
                    >
                      <Icon />
                      {name}
                    </button>
                  </div>
                ))}
              </div>
              <i className="indicator" key={active} />
            </div>
          </div>
          <div className="readout" aria-live="polite" key={active}>
            <a className="mobileNext" href="#afterPrograms">
              Continue ↓
            </a>
            <small>Program 0{active + 1} / 03</small>
            <h3>{info.name}</h3>
            <p>{info.desc}</p>
            <div>
              <span>
                <CalendarDays />
                Mon–Sat
              </span>
              <span>
                <Clock3 />
                {info.duration} min
              </span>
              <span>
                <Signal />
                {info.level}
              </span>
            </div>
          </div>
          <div className="miniWeek">
            <b>This week’s classes</b>
            {classes
              .flat()
              .filter((x) => x.group === active)
              .slice(0, 4)
              .map((x) => (
                <div key={x.day + x.time}>
                  <strong>{x.day}</strong>
                  <time>{x.time}</time>
                  {x.name}
                </div>
              ))}
            <a href="/gym/schedule">View full schedule ↗</a>
          </div>
        </div>
        <div className="programFilm" data-current={active}>
          <Pic src="sport0" alt="Barbell platform" />
          <Pic src="sport1" alt="Battle ropes" />
          <Pic src="sport2" alt="Warm-up area" />
          <a href="#afterPrograms">Continue ↓</a>
        </div>
      </div>
      <noscript>
        <style>{".rep .programTravel{display:none}"}</style>
      </noscript>
      <div className="programTravel" aria-hidden="true" />
    </section>
  );
}
const covers = [
  [
    "Built by",
    "Effort.",
    "A training space for people who show up, train hard and get stronger.",
  ],
  [
    "Hold the",
    "Pace.",
    "Rope intervals and sled sprints with just enough time to catch your breath.",
  ],
  [
    "Move",
    "Freely.",
    "Work through stiff shoulders and tight hips with a coach at your side.",
  ],
];
export function Club() {
  const [group, set] = useState(0);
  const pick = useRef<((index: number) => void) | null>(null);
  const [top, bottom, desc] = covers[group];
  return (
    <>
      <section className="clubCover">
        <img
          className="lift"
          style={{ backgroundImage: fallback[0] }}
          fetchPriority="high"
          src="/art/cp-bar1960.webp"
          srcSet="/art/cp-bar960.webp 960w, /art/cp-bar1520.webp 1520w, /art/cp-bar1960.webp 1960w"
          sizes="(max-width:700px) 170vw, 100vw"
          alt="Athlete gripping a loaded barbell on the lifting platform"
        />
        {group !== 0 && (
          <div className="gymSwap" key={group}>
            <Pic
              src={group === 1 ? "sport1" : "sport2"}
              alt={group === 1 ? "Battle ropes" : "Warm-up area"}
            />
          </div>
        )}
        <div className="clubType">
          <small role="group" aria-label="Preview training">
            {programs.map(({ name }, i) => (
              <button
                key={name}
                aria-pressed={group === i}
                aria-label={"Preview " + name + " training"}
                onClick={() => set(i)}
              >
                {name}
              </button>
            ))}
          </small>
          <h1 key={group}>
            <span>{top}</span> <span>{bottom}</span>
          </h1>
          <p aria-live="polite">{desc}</p>
          <div className="row">
            <a
              className="btn"
              href="#programs"
              onClick={(e) => {
                if (pick.current && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
                  e.preventDefault();
                  pick.current(group);
                }
              }}
            >
              Find your class ↗
            </a>
            <a href="/gym/facilities">
              <CircleArrowRight />
              Explore the club
            </a>
          </div>
        </div>
      </section>
      <Plate pick={pick} />
    </>
  );
}

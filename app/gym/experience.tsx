"use client";
import { useState } from "react";

import { Club, Plate, classes, programs, days } from "./club";
import { Pic, Picks } from "@/studio/ui";

import { type Edition } from "@/studio/edition";
import { Shell, Ask, Album, Questions } from "@/studio/site";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource/anton";
import "./brand.css";
import "./floor.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = {
  ...config,
  mark: (
    <span>
      Strength<small>Club</small>
    </span>
  ),
  items: entries,
  pages,
} as unknown as Edition;
function Schedule() {
  const [program, filter] = useState(0);
  const [day, set] = useState(0),
    [level, pick] = useState(0);
  const sessions = classes[day].filter(
    (x) =>
      (!program || x.group === program - 1) &&
      (!level || level === 1 + x.level),
  );
  return (
    <section id="Schedule" className="wrap stack">
      <div className="floorLabel">
        <b>Weekly schedule</b>
        <span>06 days / 18 classes</span>
      </div>
      <h2>On the floor</h2>
      <div className="floorFilters">
        <noscript>
          <p>
            Sample sessions begin at 07:00, 12:30 and 18:00, Monday to Saturday.
            Racks, conditioning, mobility and barbell classes rotate daily.
          </p>
        </noscript>
        <Picks
          label="Training type"
          items={["All programs", ...programs.map((p) => p.name)]}
          value={program}
          change={filter}
        />
        <Picks label="Day" items={days} value={day} change={set} />
        <Picks
          label="Level"
          items={["Everyone", "Starter", "Intermediate"]}
          value={level}
          change={pick}
        />
      </div>
      <div aria-live="polite">
        {!sessions.length && (
          <div className="emptyDay">
            <p>No classes match those filters on {days[day]}.</p>
            <button
              className="outline"
              onClick={() => {
                filter(0);
                pick(0);
              }}
            >
              Show all classes
            </button>
          </div>
        )}
        {sessions.map((x) => (
          <div key={day + x.time} className="classline">
            <span>{x.time}</span>
            <b>{x.name}</b>
            <span>
              {x.level ? "Intermediate" : "Starter"}
              <br />
              <small>{programs[x.group].coach}</small>
            </span>
            <span>{programs[x.group].duration} MIN</span>
          </div>
        ))}
      </div>
    </section>
  );
}
function Training() {
  const [i, set] = useState(0);
  return (
    <section className="wrap duo" id="Training">
      <Pic src={["sport2", "sport1", "studio2"][i]} alt="Training zone" />
      <div className="stack">
        <small>Coach’s notes　/　0{i + 1}</small>
        <h2>Set a goal</h2>
        <Picks
          label="Goal"
          items={["Strength", "Stamina", "Technique"]}
          value={i}
          change={set}
        />
        <p>
          {
            [
              "Work through squat and press sets with long recovery breaks.",
              "Alternate short bursts on the ropes with steady sled pushes.",
              "Practise the hinge with a light load. Review one movement at a time.",
            ][i]
          }
        </p>
        <SessionSplit goal={i} />
      </div>
    </section>
  );
}

const covers: Record<string, string[]> = {
  programs: [
    "Train with",
    "purpose.",
    "sport0",
    "Training programs",
    "Explore the three coaching tracks. Pick a focus for your next session.",
    "#programs",
    "Find your program",
  ],
  schedule: [
    "This",
    "week.",
    "sport1",
    "Class schedule",
    "Three starts a day, six days a week. Find your coach, session length and level.",
    "#Schedule",
    "See class times",
  ],
  plans: [
    "Your",
    "membership.",
    "sport3",
    "Monthly plans",
    "From open floor access to personal coaching. Choose how much guidance you want.",
    "#memberships",
    "Compare plans",
  ],
  facilities: [
    "Inside",
    "the club.",
    "studio2",
    "Facilities",
    "Follow the floor from the first warm-up to the last working set.",
    "#tour",
    "Tour the floor",
  ],
  about: [
    "Built on",
    "practice.",
    "sport3",
    "About the club",
    "Small groups. Coaches who know the movements. Time and space to learn the lift.",
    "#coaches",
    "Meet the team",
  ],
  contact: [
    "First",
    "session.",
    "sport0",
    "Trial & membership",
    "Try one coached class with a floor orientation. Choose a plan below to prepare a sample enquiry.",
    "#enquiry",
    "Try a class",
  ],
};
const planTitles = [
  ["Open", "floor."],
  ["Group", "training."],
  ["Personal", "coaching."],
];
function Cover({ section, detail }: { section: string; detail: number }) {
  const item = entries[detail],
    num = item ? detail + 1 : Object.keys(covers).indexOf(section) + 1;
  const [lead, accent, image, label, copy, href, action] = item
    ? [
        ...planTitles[detail],
        item.img,
        item.price,
        item.desc,
        "#plan",
        "Plan details",
      ]
    : covers[section];
  return (
    <section className={"floorCover " + (item ? "floorDetail" : section)}>
      <Pic hero src={image} alt={label} sizes="(max-width:700px) 100vw, 67vw" />
      <div className="floorCopy">
        <a href={item ? "/gym/plans" : "/gym"}>
          ← {item ? "Membership" : "Strength Club"}
        </a>
        <small>
          <i /> {label}
        </small>
        <h1>
          {lead} <em>{accent}</em>
        </h1>
        <p>{copy}</p>
        <a className="btn" href={href}>
          {action} ↓
        </a>
      </div>
      <div aria-hidden="true" className="floorIndex">
        0{num}
      </div>
    </section>
  );
}
function Plans() {
  return (
    <section className="planWall" id="memberships">
      <div className="floorLabel">
        <b>Memberships</b>
        <span>Monthly　/　No joining fee</span>
      </div>
      <h2>
        Choose your <em>pace.</em>
      </h2>
      {entries.map((item, i) => (
        <a href={"/gym/details/" + item.slug} key={item.slug}>
          <small>0{i + 1}</small>
          <Pic src={item.img} alt="" sizes="20vw" />
          <div>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
          </div>
          <strong>{item.price}</strong>
          <span>↗</span>
        </a>
      ))}
    </section>
  );
}
function FloorTour() {
  return (
    <>
      <Scene name="gymTrack" travel={116}>
        <section className="sprint">
          <div className="gymLanes">
            {[
              ["sport0", "The platform"],
              ["sport1", "Conditioning"],
              ["sport2", "Open floor"],
            ].map(([src, title], i) => (
              <figure key={src}>
                <Pic
                  src={src}
                  alt={title}
                  sizes="(max-width:760px) 85vw,54vw"
                />
                <figcaption>
                  <b>0{i + 1}</b>
                  {title}
                </figcaption>
              </figure>
            ))}
          </div>
          <a href="#tour">Open the gallery ↓</a>
        </section>
      </Scene>
      <section id="tour" className="floorTour wrap">
        <div className="floorLabel">
          <b>Equipment & spaces</b>
          <span>06 views　/　Tap to enlarge</span>
        </div>
        <h2>Tour the gym</h2>
        <Album photos={g.album} />
      </section>
    </>
  );
}
function Coaches({ inside = false }: { inside?: boolean }) {
  return (
    <section id="coaches" className="coaches">
      <Pic
        src={inside ? "cp-lift" : "sport3"}
        alt={inside ? "Deadlift setup" : "The coaching team"}
      />
      <div>
        <small>Strength Club　/　Our method</small>
        <h2>
          On your <em>side.</em>
        </h2>
        {programs.map((group, i) => (
          <div key={group.coach}>
            <h3>
              0{i + 1}　{group.coach}
            </h3>
            <p>
              {
                [
                  "Checks your setup, spots the lift and helps you choose a working weight.",
                  "Sets the distance, interval length and recovery for each round.",
                  "Guides hip and shoulder drills before you move under load.",
                ][i]
              }
            </p>
          </div>
        ))}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Static routes each load their own CSP. */}
        <a className="lineLink" href="/gym/programs">
          Explore training programs ↗
        </a>
      </div>
    </section>
  );
}
function PlanDetail({ index }: { index: number }) {
  const item = entries[index],
    next = entries[(index + 1) % entries.length];
  return (
    <>
      <section className="planDetail" id="plan">
        <div>
          <small>Monthly access　/　0{index + 1}</small>
          <h2>{item.price}</h2>
          <p>{item.extra}</p>
          <Ask g={g} item={item.name} />
        </div>
        <dl>
          {[
            "Training hours",
            "Group sessions",
            "One-to-one coaching",
            "Changing rooms",
          ].map((label, i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {
                  [
                    g.hours,
                    index === 1 ? "12 per month" : "Separate",
                    index === 2 ? "4 per month" : "Separate",
                    "Included",
                  ][i]
                }
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap floorTour">
        <h2>Where you’ll train</h2>
        <Album
          photos={item.photos.map((src) => [
            src,
            g.album.find((entry) => entry[0] === src)![1],
          ])}
        />
        <a className="nextStudy" href={"/gym/details/" + next.slug}>
          <small>Next membership</small>
          {next.name} ↗
        </a>
      </section>
    </>
  );
}
function SessionSplit({ goal }: { goal: number }) {
  const blocks = [
    [
      ["Bar prep", "10"],
      ["Main lifts", "40"],
      ["Reset", "10"],
    ],
    [
      ["Pulse up", "08"],
      ["Intervals", "30"],
      ["Walk out", "07"],
    ],
    [
      ["Joint prep", "05"],
      ["Form drills", "20"],
      ["Review", "05"],
    ],
  ][goal];
  return (
    <div aria-live="polite" className="repBreakdown">
      <strong>Sample session　/　{programs[goal].duration} min</strong>
      <div key={goal}>
        {blocks.map(([label, duration]) => (
          <div key={label}>
            <b>
              {duration}
              <small> min</small>
            </b>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page({ section = "", detail = -1 }: Props) {
  const home = !section && detail < 0;
  return (
    <Shell
      g={g}
      section={section}
      detail={detail >= 0}
      opening={
        home ? (
          <Club />
        ) : (
          <>
            <Cover section={section} detail={detail} />
            {section === "contact" && <div id="enquiry" />}
          </>
        )
      }
    >
      {section === "programs" && <Plate />}
      {(home || section === "programs") && <div id="afterPrograms" />}
      {(home || section === "schedule") && <Schedule />}
      {(home || section === "programs" || section === "facilities") && (
        <Training />
      )}
      {(home || section === "plans" || section === "programs") && <Plans />}
      {(section === "about" || home) && (
        <Coaches inside={section === "about"} />
      )}
      {(home || section === "facilities" || section === "about") && (
        <FloorTour />
      )}
      {detail >= 0 && <PlanDetail index={detail} />}
      <Questions g={g} />
    </Shell>
  );
}

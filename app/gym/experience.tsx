"use client";
import { useState } from "react";

import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource/anton";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Schedule() {
  const [day, set] = useState(0),
    [level, pick] = useState(0);
  return (
    <section id="Schedule" className="wrap stack">
      <h2>On the floor</h2>
      <noscript>
        <p>
          Sample sessions begin at 07:00, 12:30 and 18:00, Monday to Saturday.
          Racks, conditioning, mobility and barbell classes rotate daily.
        </p>
      </noscript>
      <Picks
        label="Day"
        items={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]}
        value={day}
        change={set}
      />
      <Picks
        label="Level"
        items={["Everyone", "Starter", "Intermediate"]}
        value={level}
        change={pick}
      />
      <div aria-live="polite">
        {["07:00", "12:30", "18:00"].map((t, i) => {
          const n = (i + day) % 4;
          return level && level !== 1 + (n % 2) ? null : (
            <div key={t + day} className="classline">
              <span>{t}</span>
              <b>{["Rack basics", "Sled sprint", "Mobility", "Barbell"][n]}</b>
              <span>
                {n % 2 ? "Intermediate" : "Starter"}
                <br />
                <small>
                  {
                    [
                      "Strength coach",
                      "Conditioning coach",
                      "Movement coach",
                      "Strength coach",
                    ][n]
                  }
                </small>
              </span>
              <span>45 MIN</span>
            </div>
          );
        })}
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
              "Slow the lift down and review one movement at a time.",
            ][i]
          }
        </p>
      </div>
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <section className="poster">
          <Pic hero src="sport0" alt="On the platform" />
          <h1>
            <span>Strength</span>
            <br />
            <span>Club</span>
          </h1>
          <a className="btn" href="#Schedule">
            Find a class ↓
          </a>
          <b>FREE WEIGHTS / CONDITIONING</b>
        </section>
      }
      tool={<Schedule />}
      where="schedule"
      second={<Training />}
      other="programs"
    />
  );
}

"use client";
import { useState } from "react";
import "@fontsource/anton";
import "./brand.css";
import { Nav, Pic, Flow, Picks, Select, useReady } from "@/studio/ui";
import { day, pretty } from "@/studio/math";
const classes = ["Lift club", "Engine room", "First rep"],
  levels = ["Beginner", "Advanced", "Beginner"],
  times = ["7 am", "5 pm", "8 pm"];
const sessions = [
  "Squat setup, bracing and a barbell circuit with Dev.",
  "Intervals on the sled and ropes with Asha. Prior circuit experience required.",
  "Learn three fundamental lifts in a small group with Dev.",
];
export default function Page() {
  const [d, setD] = useState(0),
    [lev, level] = useState(0),
    [i, pick] = useState(0),
    [open, set] = useState(false);
  const ready = useReady(),
    days = ready
      ? [0, 1, 2].map((n) => pretty(day(n)))
      : ["Today", "Tomorrow", "Day three"];
  const now = ready ? new Date().getHours() : 0;
  const book = (n: number) => {
    pick(n);
    set(true);
  };
  const state = (n: number) =>
    d ? "" : n === 1 ? "Full" : now >= [7, 17, 20][n] ? "Ended" : "";
  return (
    <div className="rep">
      <Nav
        id="gym"
        mark="RD ///"
        links={["Schedule", "Training", "Plans"]}
        action={
          <a className="btn" href="#Schedule">
            Free trial ↓
          </a>
        }
      />
      <main id="main">
        <div className="poster">
          <Pic hero src="sport0" alt="Barbell training in the warehouse" />
          <h1>
            REP
            <br />
            DISTRICT
          </h1>
          <b>INDORE / STRENGTH CLUB</b>
        </div>
        <section id="Schedule">
          <div className="row">
            <h2 key={d}>{d ? days[d] : "Today’s"} classes</h2>
            <Picks
              label="Day"
              value={d}
              items={["Today", ...days.slice(1)]}
              change={setD}
            />
            <Select
              label="Level"
              value={["All", "Beginner", "Advanced"][lev]}
              options={["All", "Beginner", "Advanced"]}
              change={(x) => level(["All", "Beginner", "Advanced"].indexOf(x))}
            />
          </div>
          <div aria-live="polite">
            {classes.map((x, n) =>
              !lev || lev === (n === 1 ? 2 : 1) ? (
                <button className="classline" key={x} onClick={() => book(n)}>
                  <strong>{times[n]}</strong>
                  <b>{x}</b>
                  <span>{levels[n]} · 45 min</span>
                  <span>{state(n) || "Try free"} ↗</span>
                </button>
              ) : null,
            )}
          </div>
        </section>
        <section className="wrap" id="Training">
          <h2>On the floor</h2>
          <div className="duo">
            <figure>
              <Pic src="sport3" alt="Coaches Dev and Asha" />
              <figcaption>
                Dev leads barbell technique. Asha runs our conditioning track.
              </figcaption>
            </figure>
            <figure>
              <Pic src="sport2" alt="Squat racks on the training floor" />
              <figcaption>
                Four racks, sled turf, showers and day lockers. Bring a towel.
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="wrap duo" id="Plans">
          <h2>Pick your pace</h2>
          <div className="stack">
            <h3>Floor / ₹1,800 a month</h3>
            <p>Open gym every day from 6 am to 10 pm.</p>
            <h3>District / ₹2,800 a month</h3>
            <p>Floor access plus twelve coached sessions per month.</p>
            <p>
              Pay monthly. No auto-renewal or rollover. First visit includes one
              free class on either plan, no membership required.
            </p>
            <a className="btn" href="#Schedule">
              Choose a trial ↑
            </a>
          </div>
        </section>
      </main>
      <footer>REP DISTRICT /// Vijay Nagar, Indore · Daily 6 am – 10 pm</footer>
      {open && (
        <Flow
          title="Free class trial"
          close={() => set(false)}
          reset={() => {
            setD(1);
            pick(0);
            level(0);
          }}
          result="No trial was booked."
          error={state(i) ? state(i) + " · Try the next session tomorrow." : ""}
          summary={
            classes[i] +
            " · " +
            days[d] +
            " · " +
            times[i] +
            "\n45 min · " +
            levels[i] +
            " · Free"
          }
        >
          <Select
            label="Class"
            options={classes}
            value={classes[i]}
            change={(x) => pick(classes.indexOf(x))}
          />
          <p>{sessions[i]}</p>
          <Select
            label="Session"
            options={days}
            value={days[d]}
            change={(x) => setD(days.indexOf(x))}
          />
          {state(i) && (
            <button className="outline" onClick={() => setD(1)}>
              Next session · {days[1]} at {times[i]}
            </button>
          )}
        </Flow>
      )}
    </div>
  );
}

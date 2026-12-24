"use client";
import { useState } from "react";
import "@fontsource-variable/cormorant-garamond";
import "./brand.css";
import { Nav, Pic, Flow, Select, Picks, useSlot } from "@/studio/ui";
import { money } from "@/studio/math";
const rituals = ["Rose foot soak", "Garden oils", "Still water"],
  minutes = [30, 60, 90],
  fees = [1100, 2400, 3400],
  notes = [
    "A warm bowl scattered with rose petals, followed by a quiet foot massage.",
    "A full hour with a choice of unscented or botanical oil and long, even strokes.",
    "An unhurried oil massage, a warm towel wrap and ten minutes of quiet tea.",
  ];
export default function Page() {
  const [limit, filter] = useState(1),
    [i, pick] = useState(0),
    [open, set] = useState(false);
  const slot = useSlot(["10 am", "1 pm", "5 pm"]);
  return (
    <div className="still">
      <Nav
        id="spa"
        mark="Stillwater Rituals"
        links={["Rituals", "Practitioners", "Etiquette"]}
      />
      <main id="main">
        <section className="surface">
          <Pic
            hero
            src="water0"
            alt="Frangipani floating on pale green water"
            sizes="100vw"
          />
          <div>
            <small>DAY SPA　 ·　 ALIBAUG</small>
            <h1>
              How much time
              <br />
              do you have?
            </h1>
            <Picks
              label="Time available"
              items={minutes.map((n) => n + " min")}
              value={limit}
              change={filter}
            />
            <a className="btn" href="#Rituals" aria-live="polite">
              Explore {limit + 1} {limit ? "rituals" : "ritual"} ↓
            </a>
          </div>
        </section>
        <section id="Rituals" className="wrap">
          <h2>The ritual library</h2>
          <p>
            Up to {minutes[limit]} minutes · <a href="#main">Change time ↑</a>
          </p>
          {rituals.slice(0, limit + 1).map((x, n) => (
            <button
              className="ritual"
              key={x}
              onClick={() => {
                pick(n);
                set(true);
              }}
            >
              <Pic src={"water" + [3, 1, 2][n]} />
              <h3>{x}</h3>
              <span>
                {minutes[n]} min　 {money(fees[n])} ↗
              </span>
            </button>
          ))}
        </section>
        <section className="duo wrap" id="Practitioners">
          <Pic
            src="water2"
            alt="Sunlight behind blinds in a quiet linen treatment room"
          />
          <div className="stack">
            <h2>In quiet hands</h2>
            <p>
              Behind the bamboo blinds are two linen beds and a shelf of oils.
              We keep voices low and phones away.
            </p>
            <p>
              <b>Ira</b> hosts the foot soak and prepares a fresh bowl for each
              guest. <b>Noor</b> guides the longer oil rituals, with a choice of
              music or silence in the room.
            </p>
          </div>
        </section>
      </main>
      <footer id="Etiquette">
        <h3>Before your visit</h3>
        <p>
          Allow ten minutes to settle in. Leave phones silent in your locker.
          For a change of plans, give us a day’s notice.
        </p>
        <small>Stillwater Rituals · Alibaug · Daily 9 am – 8 pm</small>
      </footer>
      {open && (
        <Flow
          title="Ritual visit"
          reset={() => {
            pick(0);
            slot.reset();
          }}
          close={() => set(false)}
          summary={
            rituals[i] +
            " · " +
            minutes[i] +
            " min · " +
            money(fees[i]) +
            "\n" +
            slot.summary +
            " · " +
            (i ? "Noor" : "Ira")
          }
        >
          <Select
            label="Ritual"
            value={rituals[i]}
            options={rituals.slice(0, limit + 1)}
            change={(x) => pick(rituals.indexOf(x))}
          />
          <p>{notes[i]}</p>
          {slot.fields}
        </Flow>
      )}
    </div>
  );
}

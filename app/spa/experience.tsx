"use client";
import { useState } from "react";
import { Ask } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/cormorant-garamond";
import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Pause() {
  const [i, set] = useState(1),
    [m, pick] = useState(0);
  return (
    <section className="wrap duo" id="pause">
      <div className="stack">
        <h2>How long can you stay?</h2>
        <Picks
          label="Duration"
          items={["30 min", "60 min", "90 min"]}
          value={i}
          change={set}
        />
        <Picks
          label="Atmosphere"
          items={["Silence", "Soft music"]}
          value={m}
          change={pick}
        />
        <h3>{entries[i].name}</h3>
        <p>
          {entries[i].desc} {entries[i].price}
        </p>
        <details className="spaTiming">
          <summary>How the time is spent</summary>
          <RitualSteps index={i} />
        </details>
        <Ask
          g={g}
          item={entries[i].name + (m ? " with music" : " in silence")}
        />
      </div>
      <Pic key={i} src={entries[i].img} alt={entries[i].name} />
    </section>
  );
}
function Aromas() {
  const [n, set] = useState(1);
  const scents = [
    [
      "Rose",
      "Petals in the foot bath",
      "A handful of rose petals floats in the basin. A warm towel follows the soak.",
      "rose-foot-soak",
    ],
    [
      "Garden",
      "A sprig of mint",
      "A fresh leaf by the oil bowl brings the garden inside. Choose the pressure before the first stroke.",
      "garden-oils",
    ],
    [
      "Unscented",
      "Plain oil, warm linen",
      "Leave out the petals and fragrance. Ask for plain oil and a quiet room when you arrive.",
      "still-water",
    ],
  ];
  return (
    <section className="botanical wrap duo">
      <div className="lotusWell">
        <div
          aria-hidden="true"
          className="lotus"
          data-scent={n}
          style={{ transform: "rotateX(37deg) rotateZ(" + n * 54 + "deg)" }}
        >
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              style={{
                transform:
                  "rotateZ(" +
                  i * 22.5 +
                  "deg) rotateX(" +
                  (i % 2 ? 36 : 12) +
                  "deg)",
              }}
            />
          ))}
        </div>
      </div>
      <div className="stack">
        <h2>Choose a scent</h2>
        <Picks
          label="Scent"
          value={n}
          items={scents.map((s) => s[0])}
          change={set}
        />
        <div className="stack" aria-live="polite">
          <h3>{scents[n][1]}</h3>
          <p>{scents[n][2]}</p>
          <a
            className="lineLink"
            href={"/" + g.id + "/details/" + scents[n][3]}
          >
            Discover the ritual ↗
          </a>
        </div>
      </div>
    </section>
  );
}
function RitualSteps({ index }: { index: number }) {
  const steps = [
    [
      ["10", "Choose petals or plain water"],
      ["15", "Settle into a foot massage"],
      ["05", "Finish with warm towels"],
    ],
    [
      ["05", "Choose an oil and pressure"],
      ["45", "Unwind with long, even strokes"],
      ["10", "Rest under warm linen"],
    ],
    [
      ["10", "Settle in and choose an oil"],
      ["60", "Massage and warm towels"],
      ["20", "Tea beside the reflection pool"],
    ],
  ][index];
  return (
    <ol>
      {steps.map(([time, text]) => (
        <li key={time}>
          <b>
            {time}
            <small> min</small>
          </b>
          {text}
        </li>
      ))}
    </ol>
  );
}
function RitualPace({ index }: { index: number }) {
  return (
    <section className="ritualPace wrap duo">
      <h2>
        Time for <i>yourself.</i>
      </h2>
      <RitualSteps index={index} />
    </section>
  );
}

export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <Scene name="lotusPool" travel={82}>
          <section className="surface">
            <aside className="poolBloom" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <div
                  key={i}
                  style={{ transform: "rotateZ(" + 40 * i + "deg)" }}
                >
                  <span />
                </div>
              ))}
              <b />
            </aside>
            <Pic hero src="water0" alt="Still pool" />
            <div>
              <span className="ripple" aria-hidden="true" />
              <h1>
                A little time
                <br />
                <i>to yourself.</i>
              </h1>
              <p>30 to 90 minutes　·　From ₹1,100</p>
              <a className="btn" href="#pause">
                Choose a ritual
              </a>
            </div>
          </section>
        </Scene>
      }
      tool={<Pause />}
      tail={props.detail !== undefined && <RitualPace index={props.detail} />}
      insert={
        props.detail === undefined &&
        (!props.section || ["treatments", "about"].includes(props.section)) ? (
          <Aromas />
        ) : null
      }
      where="treatments"
    />
  );
}

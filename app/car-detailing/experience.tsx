"use client";
import { useState } from "react";

import { Pic } from "@/studio/ui";
import { Model } from "@/studio/model";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Hood() {
  const [x, set] = useState(68);
  return (
    <section
      className="hood"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && e.target === e.currentTarget) {
          const b = e.currentTarget.getBoundingClientRect();
          set(Math.round((100 * (e.clientX - b.left)) / b.width));
        }
      }}
    >
      <Pic
        hero
        sizes="100vw"
        src="motor0"
        alt="Car under inspection lighting"
      />
      <aside className="paintStack" aria-hidden="true">
        {["Colour", "Clear coat", "Protection"].map((name, i) => (
          <div key={name}>
            <b>
              0{i + 1} / {name}
            </b>
          </div>
        ))}
      </aside>
      <span className="beam" style={{ left: x - 9 + "%" }} />
      <div>
        01 / SURFACE CARE
        <h1>
          Detail
          <br />
          <span>Works</span>
        </h1>
        <a className="btn" href="#finish">
          Compare the finish ↓
        </a>
      </div>
      <label>
        Move inspection light
        <input type="range" value={x} onChange={(e) => set(+e.target.value)} />
      </label>
    </section>
  );
}
function Finish() {
  const [x, set] = useState(50);
  return (
    <section className="wrap duo polish" id="finish">
      <div className="wipe">
        <input
          aria-label="Drag to compare the finish"
          type="range"
          value={x}
          onChange={(e) => set(+e.target.value)}
        />
        <span
          className="wipeHandle"
          aria-hidden="true"
          style={{ left: "clamp(22px," + x + "%,100% - 22px)" }}
        >
          ↔
        </span>
        <Pic src="motor1" alt="Polished paint" />
        <div style={{ width: x + "%" }} />
      </div>
      <div className="stack">
        <h2>Read the reflection.</h2>
        <p>
          Slide the divider over the tail light. The left side shows simulated
          haze, while the right keeps the original reflection.
        </p>
        <div className="wipeReadout">
          Simulated haze / Polished
          <output>{x}% haze</output>
        </div>
      </div>
    </section>
  );
}
function Bay({ start = 1 }: { start?: number }) {
  const [step, set] = useState(start);
  const service = entries[step];
  const needs = ["Dust & road film", "Swirls & haze", "Finish protection"];
  return (
    <section className="serviceBay wrap">
      <small>02　/　SERVICE SELECTOR</small>
      <h2>What do you see?</h2>
      <div className="bayTabs">
        {needs.map((label, i) => (
          <button key={label} aria-pressed={step === i} onClick={() => set(i)}>
            0{i + 1}　{label}
          </button>
        ))}
      </div>
      <div className="bayResult duo">
        <figure>
          <Pic
            key={step}
            src={["motor3", "motor2", "motor1"][step]}
            alt={service.name}
          />
          <span aria-hidden="true" />
        </figure>
        <div className="stack" aria-live="polite">
          <h3>{service.name}</h3>
          <strong>{service.price}</strong>
          <p>{service.extra}</p>
          <a className="btn" href={"/" + g.id + "/details/" + service.slug}>
            Inspect service ↗
          </a>
        </div>
      </div>
    </section>
  );
}
function JobSheet({ service }: { service: number }) {
  const jobs = [
    [
      ["Rinse", "Loosen the grit around the lower panels and wheels."],
      ["Foam", "Wash from the roof down with separate mitts for the wheels."],
      ["Dry", "Blot the paint dry and check door edges for drips."],
    ],
    [
      ["Inspect", "Map swirl marks under a strip light after the wash."],
      ["Test", "Polish a small area and compare it with the panel beside it."],
      [
        "Correct",
        "Work panel by panel, then bring the car into daylight for a final check.",
      ],
    ],
    [
      ["Prepare", "Wash and correct the finish before applying a panel wipe."],
      [
        "Level",
        "Spread the coating in small sections and check the reflections for high spots.",
      ],
      [
        "Cure",
        "Leave the car indoors for the initial cure. Collect the care sheet with your keys.",
      ],
    ],
  ][service];
  return (
    <section className="jobSheet wrap">
      <small>WORK ORDER　/　0{service + 1}</small>
      <h2>In the bay.</h2>
      <ol>
        {jobs.map(([name, desc], n) => (
          <li key={name}>
            <h3>
              <span>0{n + 1}　</span>
              {name}
            </h3>
            <p>{desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <Scene name="inspection" travel={92}>
          <Hood />
        </Scene>
      }
      tail={props.detail !== undefined && <JobSheet service={props.detail} />}
      insert={
        props.detail === undefined &&
        (!props.section ||
          ["services", "packages", "about"].includes(props.section)) ? (
          <Bay />
        ) : null
      }
      tool={<Finish />}
      where="gallery"
      second={
        <section className="wrap duo">
          <h2>Under the coating</h2>
          <Model subject="paint">
            <Pic src="motor2" alt="Paint correction" />
          </Model>
        </section>
      }
      other="services"
    />
  );
}

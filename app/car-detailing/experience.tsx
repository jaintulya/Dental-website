"use client";
import { useState } from "react";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
import { Nav, Pic, Flow, Select, useSlot } from "@/studio/ui";
import { Model } from "@/studio/model";
import { money, quote } from "@/studio/math";
const sizes = ["Hatchback", "Sedan", "SUV"],
  services = ["Studio wash", "Paint correction", "Ceramic coat"],
  extras = ["Wheel deep clean", "Glass polish"],
  rates = [900, 4800, 12900],
  hours = [1, 4, 8];
export default function Page() {
  const [light, shine] = useState(54),
    [split, move] = useState(34),
    [size, change] = useState(0),
    [i, pick] = useState(0),
    [add, extra] = useState<number[]>([]),
    [open, set] = useState(false);
  const slot = useSlot(["8 am", "9 am"]),
    costs = [500, 800],
    total = quote(
      rates[i],
      size * 500,
      add.map((x) => costs[x]),
    );
  const book = (n: number) => {
    pick(n);
    set(true);
  };
  return (
    <div className="coat">
      <Nav
        id="car-detailing"
        mark="C//W"
        links={["Finish", "Services", "Process"]}
        action={
          <button className="btn" onClick={() => book(i)}>
            Get estimate
          </button>
        }
      />
      <main id="main">
        <section className="hood">
          <Pic
            hero
            src="motor0"
            sizes="100vw"
            alt="Silver headlamp and metallic bonnet under strip lighting"
          />
          <div className="beam" style={{ left: light + "%" }} />
          <div>
            <small>PRECISION DETAILING　/　NOIDA</small>
            <h1>
              CLEARCOAT
              <br />
              WORKS<span>.</span>
            </h1>
          </div>
          <label>
            Move studio light
            <input
              type="range"
              aria-label="Studio light"
              value={light}
              onChange={(e) => shine(+e.target.value)}
            />
          </label>
        </section>
        <section id="Finish" className="duo wrap">
          <div className="stack">
            <small>01 / FINISH TEST</small>
            <h2>Read the reflection.</h2>
            <p>
              Compare a simulated haze on the left with a polished surface on
              the right. Use the slider or arrow keys. Open the curved 3D sample
              to see how a highlight follows the crease.
            </p>
          </div>
          <div>
            <Model subject="paint">
              <div className="wipe">
                <Pic src="motor1" alt="Glossy metallic rear panel" />
                <div style={{ width: split + "%" }} />
              </div>
            </Model>
            <label>
              Before / After · {split}% haze visible
              <input
                aria-label="Before and after"
                type="range"
                value={split}
                onChange={(e) => move(+e.target.value)}
              />
            </label>
          </div>
        </section>
        <section className="wrap" id="Services">
          <h2>Service bay</h2>
          {services.map((x, n) => (
            <button key={x} onClick={() => book(n)}>
              <b>
                0{n + 1} / {x}
              </b>
              <span>
                {hours[n]} hr · From {money(rates[n])} ↗
              </span>
            </button>
          ))}
        </section>
        <section className="duo wrap" id="Process">
          <Pic src="motor2" alt="Technician machine polishing a panel" />
          <div className="stack">
            <h2>In the bay</h2>
            <p>01 / Inspect under strip lights, rinse and foam wash.</p>
            <p>
              02 / For correction, test a small area before machine polishing.
              The ceramic package adds a final coating and indoor curing time.
            </p>
            <h3>Aftercare</h3>
            <p>
              Use a clean wash mitt and a pH-neutral shampoo. Follow the coating
              handover card for the first wash date.
            </p>
          </div>
        </section>
      </main>
      <footer>C//W　 Sector 62, Noida · Daily 8 am – 7 pm</footer>
      {open && (
        <Flow
          title="Detailing estimate"
          close={() => set(false)}
          reset={() => {
            pick(0);
            change(0);
            extra([]);
            slot.reset();
          }}
          summary={[
            services[i] + " " + money(rates[i]),
            sizes[size] + " + " + money(size * 500),
            ...add.map((n) => extras[n] + " + " + money(costs[n])),
            "Total " +
              money(total) +
              " · " +
              (hours[i] + add.length * 0.5) +
              " hr",
            slot.summary,
          ].join("\n")}
        >
          <Select
            label="Vehicle size"
            options={sizes}
            value={sizes[size]}
            change={(x) => change(sizes.indexOf(x))}
          />
          <Select
            label="Service"
            options={services}
            value={services[i]}
            change={(x) => pick(services.indexOf(x))}
          />
          {extras.map((x, n) => (
            <label key={x} className="row">
              <input
                type="checkbox"
                checked={add.includes(n)}
                onChange={() =>
                  extra(
                    add.includes(n) ? add.filter((v) => v !== n) : [...add, n],
                  )
                }
              />
              {x} · {money(costs[n])} / 30 min
            </label>
          ))}
          {slot.fields}
        </Flow>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
import { entries } from "./data";
import { Nav, Pic, Flow, Select, useSlot } from "@/studio/ui";
import { money, fits } from "@/studio/math";
import { Plan } from "@/studio/plan";
const amenities = [
  "Lift · Coworking lounge",
  "Terrace · Cycle parking",
  "Courtyard · Gym",
  "Private garden · Garage",
];
const budgets = ["Any budget", "₹60 lakh", "₹90 lakh", "₹1.2 crore"],
  bedrooms = ["Any", "1", "2", "3"];
export default function Page({ detail = -1 }: { detail?: number }) {
  const [area, place] = useState("All areas"),
    [cap, limit] = useState(0),
    [beds, count] = useState(0),
    [pair, compare] = useState<number[]>([]),
    [open, set] = useState(false);
  const slot = useSlot();
  const found = entries.filter((x) =>
    fits(
      x,
      area === "All areas" ? "" : area,
      [Infinity, 6000000, 9000000, 12000000][cap],
      beds,
    ),
  );
  const clear = () => {
    place("All areas");
    limit(0);
    count(0);
  };
  const h = entries[detail],
    view = (
      <button className="btn" onClick={() => set(true)}>
        Preview viewing ↗
      </button>
    );
  const cost = (x: typeof h) => (
    <p>
      Home {money(x.price - 150000)}
      <br />
      Parking ₹1,00,000 · Setup ₹50,000
      <br />
      <strong>Total {money(x.price)}</strong>
    </p>
  );
  return (
    <div className="block">
      <Nav
        id="real-estate"
        mark="▥ Block & Bay"
        links={h ? ["Plan"] : ["Homes", "Compare", "Map"]}
        action={
          h ? (
            view
          ) : (
            <a href="#Homes" className="btn">
              Find a home
            </a>
          )
        }
      />
      <main id="main">
        {h ? (
          <>
            <section className="duo wrap">
              <Pic
                hero
                src={detail > 3 ? "more" + (detail - 4) : "home" + h.img}
                alt={h.name + " exterior"}
              />
              <div className="stack">
                <a href="/real-estate">← All homes</a>
                <h1>{h.name}</h1>
                <p>
                  {h.area} / {h.beds} BHK / {h.size} sq ft
                </p>
                {cost(h)}
                <p>{amenities[h.img]}</p>
                {view}
              </div>
            </section>
            <section id="Plan" className="duo wrap">
              <h2>
                Typical plan
                <br />
                <small>Schematic · Not to scale</small>
              </h2>
              <Plan beds={h.beds} variant={detail} />
            </section>
          </>
        ) : (
          <>
            <section className="finder">
              <small>RESIDENTIAL INDEX / PUNE</small>
              <h1>Where to next?</h1>
              <div className="filters">
                <Select
                  label="Neighbourhood"
                  options={["All areas", "Baner", "Aundh", "Kalyani"]}
                  value={area}
                  change={place}
                />
                <Select
                  label="Budget up to"
                  options={budgets}
                  value={budgets[cap]}
                  change={(x) => limit(budgets.indexOf(x))}
                />
                <Select
                  label="Bedrooms"
                  options={bedrooms}
                  value={bedrooms[beds]}
                  change={(x) => count(bedrooms.indexOf(x))}
                />
                <a className="btn" href="#Homes">
                  View {found.length} homes ↓
                </a>
              </div>
            </section>
            <section id="Homes">
              <div className="row">
                <h2 aria-live="polite">{found.length || "No"} matches</h2>
                <button className="bare" onClick={clear}>
                  Reset filters ↺
                </button>
              </div>
              <div className="three">
                {found.map((x) => {
                  const n = entries.indexOf(x),
                    added = pair.includes(n);
                  return (
                    <article key={x.slug}>
                      <a href={"/real-estate/properties/" + x.slug}>
                        <Pic
                          hero={n === 0}
                          sizes="(max-width:800px) 90vw, 30vw"
                          src={n > 3 ? "more" + (n - 4) : "home" + x.img}
                          alt={x.name + " exterior"}
                        />
                        <small>
                          {x.area} / {x.beds} BHK / {x.size} sq ft
                        </small>
                        <h3>{x.name} ↗</h3>
                      </a>
                      <div className="row">
                        <b>{money(x.price)}</b>
                        <button
                          className="outline"
                          disabled={!added && pair.length === 2}
                          aria-pressed={added}
                          onClick={() =>
                            compare(
                              added
                                ? pair.filter((j) => j !== n)
                                : [...pair, n],
                            )
                          }
                        >
                          {added ? "Remove" : "+ Compare"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
            <section id="Compare" className="wrap stack">
              <h2>Compare homes ({pair.length}/2)</h2>
              <p role="status">
                {pair.length === 2
                  ? "Remove one to change your comparison."
                  : "Select two listings to compare costs and space."}
              </p>
              <div className="duo">
                {pair.map((n) => {
                  const x = entries[n];
                  return (
                    <div key={n} className="stack">
                      <h3>
                        {x.name} · {x.beds} BHK
                      </h3>
                      <p>
                        {x.area} · {x.size} sq ft · {amenities[x.img]}
                      </p>
                      {cost(x)}
                      <div className="row">
                        <a
                          className="btn"
                          href={"/real-estate/properties/" + x.slug}
                        >
                          Plan & viewing
                        </a>
                        <button
                          className="bare"
                          onClick={() => compare(pair.filter((j) => j !== n))}
                        >
                          Remove {x.name}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
            <section className="wrap duo" id="Map">
              <div className="stack">
                <h2>Area guide</h2>
                <p>Schematic only. Choose an area to narrow the index.</p>
              </div>
              <div className="district">
                {["Baner", "Aundh", "Kalyani"].map((x) => (
                  <a key={x} href="#Homes" onClick={() => place(x)}>
                    ● {x}
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <footer>
        BLOCK &amp; BAY / Fictional Pune property index · Prices include parking
        and setup.
      </footer>
      {open && (
        <Flow
          title="Home viewing"
          close={() => set(false)}
          reset={slot.reset}
          summary={h.name + " · " + money(h.price) + "\n" + slot.summary}
          result="No viewing was scheduled."
        >
          {slot.fields}
        </Flow>
      )}
    </div>
  );
}

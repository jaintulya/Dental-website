"use client";
import { useState } from "react";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "./brand.css";
import { Nav, Pic, Flow, Select, useSlot } from "@/studio/ui";
import { salon, money } from "@/studio/math";
const cuts = ["The blunt bob", "Long layers", "Cloud curls"],
  types = ["Precision cut", "Cut & blowout", "Dry curl cut"],
  people = [["Ria", "Nia"], ["Ria"], ["Nia"]];
export default function Page() {
  const [i, pick] = useState(0),
    [person, choose] = useState("Ria"),
    [extra, add] = useState(false),
    [open, set] = useState(false);
  const slot = useSlot(["11 am", "1 pm", "4 pm"]),
    { price, duration } = salon([1400, 1700, 2100][i], [45, 60, 75][i], extra);
  const change = (n: number) => {
    pick(n);
    if (!people[n].includes(person)) choose(people[n][0]);
  };
  return (
    <div className="paper">
      <Nav
        id="salon"
        mark="CP / S"
        links={["Looks", "Stylists", "Studio notes"]}
        action={
          <button className="btn" onClick={() => set(true)}>
            Book a look
          </button>
        }
      />
      <main id="main">
        <h1>
          Cut Paper <i>Studio</i>
        </h1>
        <div className="edition">
          HAIR ATELIER <span>THE CUT EDIT / VOL. 01</span> MUMBAI
        </div>
        <section className="looks" id="Looks">
          {cuts.map((x, n) => (
            <button
              key={x}
              onClick={() => {
                change(n);
                set(true);
              }}
            >
              <Pic
                hero={n === 0}
                src={"style" + n}
                alt={x}
                sizes="(max-width:700px) 95vw, 33vw"
              />
              <span>
                0{n + 1} / {x} ↗
              </span>
              {types[n]} · {[45, 60, 75][n]} min ·{" "}
              {money([1400, 1700, 2100][n])}
            </button>
          ))}
        </section>
        <section className="wrap duo" id="Stylists">
          <Pic src="style3" alt="Ria and Nia in the studio" />
          <div className="stack">
            <small>BEHIND THE SCISSORS</small>
            <h2>
              Two chairs.
              <br />
              <i>Two signatures.</i>
            </h2>
            <h3>Ria / Movement</h3>
            <p>Soft layers, swingy ends and a blunt line with room to move.</p>
            <button
              className="bare"
              onClick={() => {
                change(1);
                choose("Ria");
                set(true);
              }}
            >
              See Ria’s long layers ↗
            </button>
            <h3>Nia / Shape</h3>
            <p>Dry sculpting for curls and geometric bobs cut at the jaw.</p>
            <button
              className="bare"
              onClick={() => {
                change(2);
                set(true);
              }}
            >
              See Nia’s cloud curls ↗
            </button>
          </div>
        </section>
        <section className="wrap duo" id="Studio-notes">
          <h2>Studio notes</h2>
          <p>
            Come with dry, product-free hair for a curl cut. After a blowout,
            keep a wide-tooth comb handy for the ends. Please move or cancel at
            least 24 hours ahead. We hold chairs for ten minutes.
          </p>
        </section>
      </main>
      <footer>Cut Paper Studio ★ Bandra West · 10 am to 7 pm daily</footer>
      {open && (
        <Flow
          title="Book a look"
          close={() => set(false)}
          reset={() => {
            pick(0);
            choose("Ria");
            add(false);
            slot.reset();
          }}
          summary={
            cuts[i] +
            " · " +
            types[i] +
            " with " +
            person +
            (extra ? " + gloss" : "") +
            "\n" +
            slot.summary +
            " · " +
            duration +
            " min · " +
            money(price)
          }
        >
          <Select
            label="Look"
            options={cuts}
            value={cuts[i]}
            change={(v) => change(cuts.indexOf(v))}
          />
          <Select
            label="Compatible stylist"
            options={people[i]}
            value={person}
            change={choose}
          />
          <label className="row">
            <input
              type="checkbox"
              checked={extra}
              onChange={(e) => add(e.target.checked)}
            />
            Gloss finish · + ₹500 / 15 min
          </label>
          {slot.fields}
        </Flow>
      )}
    </div>
  );
}

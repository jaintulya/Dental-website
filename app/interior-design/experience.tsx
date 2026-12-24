"use client";
import { useState } from "react";
import "@fontsource-variable/cormorant-garamond";
import "./brand.css";
import { Nav, Pic, Flow, Select, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";
import { Plan } from "@/studio/plan";
import { entries } from "./data";
const samples = ["White oak", "Veined stone", "Cane"],
  scopes = ["Concept only", "Design & site visits"],
  budgets = ["₹2–5 lakh", "₹5–10 lakh", "₹10–20 lakh"];
export default function Page({ detail = -1 }: { detail?: number }) {
  const first = Math.max(0, detail),
    [i, pick] = useState(first),
    [mode, show] = useState(1),
    [m, material] = useState(first),
    [scope, setScope] = useState(scopes[0]),
    [budget, cost] = useState(budgets[0]),
    [open, set] = useState(false);
  const x = entries[detail],
    brief = (
      <button className="btn" onClick={() => set(true)}>
        Start a brief ↗
      </button>
    );
  return (
    <div className="grain">
      <Nav
        id="interior-design"
        mark="Plane & Grain"
        links={x ? ["Study", "Materials"] : ["Projects", "Process"]}
        action={brief}
      />
      <main id="main">
        {x ? (
          <>
            <section id="Study" className="wrap stack">
              <a href="/interior-design">← Journal</a>
              <small>
                0{detail + 1} / {x.city} / {x.room}
              </small>
              <h1>{x.name}</h1>
              <p>{x.story}</p>
              <Picks
                label="Compare room"
                items={["Plan", "Finished room", "Both"]}
                value={mode}
                change={show}
              />
              <div className={mode === 2 ? "duo" : "study"}>
                {mode !== 1 && (
                  <Plan
                    variant={detail}
                    label={detail === 2 ? "Lounge" : x.room}
                  />
                )}
                {mode !== 0 && (
                  <Pic
                    src={"room" + detail}
                    hero
                    alt={x.room + " in " + x.city}
                  />
                )}
              </div>
              <small>Concept plan · {x.material} finish</small>
            </section>
            <section className="wrap duo" id="Materials">
              <div className="stack">
                <h2>Material library</h2>
                <Picks
                  label="Finish"
                  items={samples}
                  value={m}
                  change={material}
                />
                <p aria-live="polite">
                  {
                    [
                      "Pale, open grain for long shelves and joinery.",
                      "One continuous piece across worktop and sill.",
                      "Fine open weave for screens and bed frames.",
                    ][m]
                  }
                </p>
                <Pic src="room3" alt="Timber, stone and textile samples" />
                {brief}
              </div>
              <div className="stack">
                <h3>One-bedroom study</h3>
                <Model subject="apartment">
                  <Plan />
                </Model>
              </div>
            </section>
          </>
        ) : (
          <>
            <div className="journal">
              <h1>
                Rooms for
                <br />
                <i>daily life.</i>
              </h1>
              <p>
                Interiors and made-to-measure furniture
                <br />
                Ahmedabad, India
              </p>
            </div>
            <section id="Projects">
              {entries.map((e, n) => (
                <a key={e.slug} href={"/interior-design/projects/" + e.slug}>
                  <figure>
                    <Pic
                      src={"room" + n}
                      alt={e.room + " with " + e.material.toLowerCase()}
                      hero={n === 0}
                      sizes="90vw"
                    />
                    <figcaption>
                      0{n + 1}　 {e.name} ↗{" "}
                      <span>
                        {e.city} / {e.room}
                      </span>
                    </figcaption>
                  </figure>
                </a>
              ))}
            </section>
            <section className="wrap duo" id="Process">
              <h2>
                From footprint
                <br />
                to finish.
              </h2>
              <div className="stack">
                <p>
                  01　Walk through a day in the room. Mark the routes, the light
                  and the things that must stay.
                </p>
                <p>
                  02　Review a scaled plan, material samples and joinery
                  drawings.
                </p>
                <p>
                  03　Take the concept to your contractor or add site visits for
                  finish checks. Construction is quoted separately.
                </p>
                {brief}
              </div>
            </section>
          </>
        )}
      </main>
      <footer>Plane &amp; Grain　 /　 Interiors journal</footer>
      {open && (
        <Flow
          title="Project brief"
          close={() => set(false)}
          reset={() => {
            pick(first);
            material(first);
            setScope(scopes[0]);
            cost(budgets[0]);
          }}
          result="No project brief was sent."
          summary={
            entries[i].room + " · " + samples[m] + "\n" + scope + " · " + budget
          }
        >
          <Select
            label="Room"
            options={entries.map((e) => e.room)}
            value={entries[i].room}
            change={(v) => pick(entries.findIndex((e) => e.room === v))}
          />
          <Select
            label="Finish"
            options={samples}
            value={samples[m]}
            change={(v) => material(samples.indexOf(v))}
          />
          <Select
            label="Scope"
            options={scopes}
            value={scope}
            change={setScope}
          />
          <Select
            label="Budget"
            options={budgets}
            value={budget}
            change={cost}
          />
        </Flow>
      )}
    </div>
  );
}

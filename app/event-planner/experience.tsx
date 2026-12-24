"use client";
import { useState } from "react";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "./brand.css";
import { Nav, Pic, Flow, Select, Picks } from "@/studio/ui";
import { entries } from "./data";
import { Flower } from "lucide-react";
const budgets = ["₹1–3 lakh", "₹3–8 lakh", "₹8–15 lakh", "₹15 lakh+"],
  moods = entries.map((x) => x.mood);
export default function Page({ detail = -1 }: { detail?: number }) {
  const first = Math.max(detail, 0),
    [i, pick] = useState(first),
    [m, style] = useState(first),
    [guests, count] = useState("100"),
    [budget, cost] = useState(budgets[1]),
    [open, set] = useState(false);
  const x = entries[detail],
    book = (
      <button className="btn" onClick={() => set(true)}>
        Plan an event
      </button>
    );
  return (
    <div className="parade">
      <Nav
        id="event-planner"
        mark={
          <>
            <Flower /> Marigold Parade
          </>
        }
        links={x ? ["Story", "Gallery"] : ["Occasions", "Planning"]}
        action={book}
      />
      <main id="main">
        {x ? (
          <>
            <section className="wrap duo" id="Story">
              <div className="stack">
                <a href="/event-planner">← All occasions</a>
                <small>SAMPLE BRIEF / {x.type}</small>
                <h1>{x.name}</h1>
                <p>{x.brief}</p>
                <h3>Concept</h3>
                <p>{x.story}</p>
              </div>
              <Pic hero src={"party" + detail} alt={x.name} />
            </section>
            <section id="Gallery" className="wrap stack">
              <h2>On the day</h2>
              <p>{x.time}</p>
              <div className="duo">
                {[
                  ["party0", "party3"],
                  ["events2", "events3"],
                  ["events0", "events1"],
                ][detail].map((src, n) => (
                  <Pic
                    key={src}
                    src={src}
                    alt={x.name + (n ? " guests" : " setting")}
                  />
                ))}
              </div>
              {book}
            </section>
          </>
        ) : (
          <>
            <section className="invite">
              <Pic
                hero
                src="party0"
                sizes="100vw"
                alt="Garlands above a palace courtyard at dusk"
              />
              <div>
                <Flower size={46} />
                <small>YOU’RE INVITED</small>
                <h1>
                  Marigold
                  <br />
                  <i>Parade</i>
                </h1>
                <p>Celebrations across Rajasthan</p>
                <a href="#Occasions" className="btn">
                  Open the album ↓
                </a>
              </div>
            </section>
            <section id="Occasions" className="wrap">
              <h2>The occasion albums</h2>
              <div className="three">
                {entries.map((e, n) => (
                  <a key={n} href={"/event-planner/portfolio/" + e.slug}>
                    <Pic src={"party" + e.img} alt={e.type} />
                    <small>
                      0{n + 1} / {e.type}
                    </small>
                    <h3>{e.name} ↗</h3>
                  </a>
                ))}
              </div>
            </section>
            <section id="Planning" className="wrap duo">
              <Pic src="party3" alt="Guests dancing under falling petals" />
              <div className="stack">
                <h2>From save the date to last dance.</h2>
                <p>
                  We scout venues, sketch the setting and coordinate vendors. On
                  the day, one producer keeps the running order and another
                  looks after guests.
                </p>
                {book}
              </div>
            </section>
          </>
        )}
      </main>
      <footer>
        <Flower /> Marigold Parade · Jaipur, India
      </footer>
      {open && (
        <Flow
          title="Event brief"
          reset={() => {
            pick(first);
            style(first);
            count("100");
            cost(budgets[1]);
          }}
          close={() => set(false)}
          result="No enquiry was sent."
          summary={
            entries[i].type +
            " · " +
            guests +
            " guests\n" +
            budget +
            " · " +
            moods[m] +
            " mood"
          }
        >
          <Select
            label="Event type"
            options={entries.map((e) => e.type)}
            value={entries[i].type}
            change={(v) => pick(entries.findIndex((e) => e.type === v))}
          />
          <Select
            label="Guest count"
            options={["20", "50", "100", "120", "180", "250", "500"]}
            value={guests}
            change={count}
          />
          <Select
            label="Budget range"
            options={budgets}
            value={budget}
            change={cost}
          />
          <Picks label="Mood" items={moods} value={m} change={style} />
        </Flow>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import "@fontsource-variable/manrope";
import "./brand.css";
import { Nav, Flow, Pic, Select, useSlot, FAQs } from "@/studio/ui";
import { money } from "@/studio/math";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
const care = ["First check-up", "Cleaning visit", "Smile consultation"];
const notes = [
  "Meet Dr Mira, take a look together and leave with an itemised plan.",
  "We set aside extra time for cleaning and a conversation about your routine.",
  "Bring your questions about appearance. Compare options and fees with Mira.",
];
const fees = [600, 1500, 900],
  mins = [30, 45, 30];
export default function Page() {
  const [i, pick] = useState(0),
    [open, set] = useState(false),
    [step, see] = useState(0);
  const slot = useSlot(undefined, 1);
  const book = (n: number) => {
    pick(n);
    set(true);
  };
  return (
    <div className="mint">
      <Nav
        id="dentist"
        mark={
          <>
            <svg width="36" height="40" viewBox="0 0 40 42" aria-hidden>
              <path
                fill="currentColor"
                d="M20 4C-6-8 1 22 7 36Q13 47 17 28Q20 19 23 28Q27 47 33 36C39 22 46-8 20 4"
              />
            </svg>
            Molar &amp; Mint
          </>
        }
        links={["Your visit", "Treatments", "FAQ"]}
        action={
          <button className="btn" onClick={() => book(0)}>
            Plan a visit
          </button>
        }
      />
      <main id="main">
        <section className="tooth duo">
          <div className="stack">
            <small>
              <i /> FAMILY DENTISTRY · PUNE
            </small>
            <h1>
              Your first visit,
              <br />
              <em>step by step.</em>
            </h1>
            <p>
              Get to know the chair, the team and the cost before you come in.
              We’ll take it at your pace.
            </p>
            <button className="btn" onClick={() => book(0)}>
              Choose a time <ArrowUpRight />
            </button>
            <span>First check-up · ₹600 · 30 minutes</span>
          </div>
          <Pic
            hero
            src="dental0"
            alt="Illustrated tooth cutaway with enamel, dentine and a branching centre"
          />
        </section>
        <div className="strip row">
          <span className="row">
            <Clock /> Every day · 9 am – 6 pm
          </span>
          <span className="row">
            <MapPin /> Mint Lane, Aundh
          </span>
        </div>
        <section id="Your-visit" className="duo wrap">
          <div className="stack">
            <small>01 / YOUR VISIT</small>
            <h2>What happens in those 30 minutes?</h2>
            <p>
              “I’m Dr Mira Shah. I’ll walk you through what I see with a mirror.
              Raise a hand any time for a pause.”
            </p>
          </div>
          <div className="stack">
            {["Say hello", "Take a closer look", "Decide together"].map(
              (x, n) => (
                <button
                  className="phase"
                  key={x}
                  aria-pressed={n === step}
                  onClick={() => see(n)}
                >
                  <b>
                    0{n + 1}　{x}
                  </b>
                  {step === n && (
                    <span>
                      {
                        [
                          "5 min · Meet your dentist and talk about what brought you here.",
                          "15 min · A chair-side examination with a light and mirror.",
                          "10 min · Review notes, costs and any next visit before you decide.",
                        ][n]
                      }
                    </span>
                  )}
                </button>
              ),
            )}
          </div>
        </section>
        <section className="wrap stack" id="Treatments">
          <h2>Treatments &amp; fees</h2>
          {care.map((x, n) => (
            <button className="service" key={x} onClick={() => book(n)}>
              {x}
              <span>
                {mins[n]} min · {money(fees[n])}
              </span>
              <ArrowUpRight />
            </button>
          ))}
        </section>
        <section className="wrap duo" id="FAQ">
          <h2>Before you arrive</h2>
          <div>
            <FAQs
              items={[
                [
                  "Can I bring someone?",
                  "Yes. There’s a spare chair beside yours.",
                ],
                [
                  "Is treatment included?",
                  "The check-up covers the examination and discussion. We quote separately for any further work.",
                ],
                [
                  "What if I’m nervous?",
                  "We can start with a chat away from the chair.",
                ],
              ]}
            />
          </div>
        </section>
      </main>
      <footer>
        <h3>Molar &amp; Mint</h3>Family dentistry · Aundh, Pune
      </footer>
      {open && (
        <Flow
          title="Plan your visit"
          close={() => set(false)}
          reset={() => {
            pick(0);
            slot.reset();
          }}
          error={slot.error}
          summary={
            care[i] +
            " · " +
            mins[i] +
            " min · " +
            money(fees[i]) +
            "\n" +
            slot.summary
          }
        >
          <Select
            label="Treatment"
            options={care}
            value={care[i]}
            change={(v) => pick(care.indexOf(v))}
          />
          <p>{notes[i]}</p>
          {slot.fields}
        </Flow>
      )}
    </div>
  );
}

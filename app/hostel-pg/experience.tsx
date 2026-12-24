"use client";
import { useState } from "react";

import "./brand.css";
import { Nav, Pic, Flow, Select, useSlot, Picks } from "@/studio/ui";
import { money, rent } from "@/studio/math";
const rooms = ["Single", "Double", "Triple"],
  rates = [16000, 12000, 9000],
  stock = ["Full", "2 beds left", "4 beds left"];
export default function Page() {
  const [i, pick] = useState(1),
    [open, set] = useState(false),
    [tour, show] = useState(0),
    slot = useSlot(["10 am", "3 pm", "6 pm"]);
  const { monthly, due } = rent(rates[i], 5000);
  return (
    <div className="common">
      <Nav
        id="hostel-pg"
        mark="CF ↱ Common Floor"
        links={["Rent", "Room tour", "House rules"]}
        action={
          <button className="btn" onClick={() => set(true)}>
            Tour the PG
          </button>
        }
      />
      <main id="main">
        <section id="Rent">
          <div className="station">
            <h1>
              Common Floor
              <br />
              Living
            </h1>
            <div>
              ↗ 8 min walk to Tech Park
              <br />↗ 4 min to College Gate bus stop
              <br />
              Hinjawadi · Pune
            </div>
          </div>
          <div className="availability">
            {rooms.map((r, n) => (
              <button
                key={r}
                aria-pressed={i === n}
                onClick={() => {
                  pick(n);
                  show(0);
                }}
              >
                <span>
                  0{n + 1} / {r}
                </span>
                <b>
                  {money(rates[n])}
                  <small> / mo</small>
                </b>
                <span>
                  {stock[n]} {i === n ? "✓" : "↗"}
                </span>
              </button>
            ))}
          </div>
        </section>
        <section className="duo" id="Room-tour">
          <div className="stack">
            <Pic
              hero
              src={tour ? "living3" : "living" + [1, 0, 2][i]}
              alt={tour ? "Dining area" : rooms[i] + " room"}
            />
            <Picks
              label="Room tour"
              items={["Bedroom", "Dining hall"]}
              value={tour}
              change={show}
            />
            <p>
              {tour
                ? "Breakfast from 7 am, dinner from 7 pm. Vegetarian meals included."
                : [
                    "A quiet desk and a private room.",
                    "Two window-side beds and a desk each.",
                    "Shared bunks and individual lockers.",
                  ][i]}
            </p>
          </div>
          <div className="stack" aria-live="polite">
            <h2>{rooms[i]} room</h2>
            <p>{stock[i]} · Rent per person</p>
            <p>
              First month　 {money(monthly)}
              <br />
              Refundable deposit　 ₹5,000
            </p>
            <h3>Move in for {money(due)}</h3>
            <p>Then {money(monthly)} monthly. No setup fees.</p>
            {!i ? (
              <>
                <p>
                  All single rooms are occupied. Double rooms still have space.
                </p>
                <button className="btn" onClick={() => pick(1)}>
                  See double rooms ↗
                </button>
              </>
            ) : (
              <button className="btn" onClick={() => set(true)}>
                Plan a tour ↗
              </button>
            )}
          </div>
        </section>
        <section id="House-rules" className="duo wrap">
          <h2>Under one roof.</h2>
          <p>
            Rent includes shared Wi-Fi, electricity, two meals a day and weekly
            cleaning. Quiet hours start at 10 pm. Guests sign in downstairs and
            leave by 8 pm. Give 30 days’ notice to move out. The deposit is
            returned after a room check, less any damage costs.
          </p>
        </section>
      </main>
      <footer>CF ↱ Building 4 · College Gate Road · Hinjawadi, Pune</footer>
      {open && (
        <Flow
          title="Room tour"
          error={!i ? "Single rooms are full. Choose double or triple." : ""}
          reset={() => {
            pick(1);
            slot.reset();
          }}
          close={() => set(false)}
          result="No tour was arranged."
          summary={
            rooms[i] +
            " · " +
            slot.summary +
            "\nMove-in " +
            money(due) +
            " · Monthly " +
            money(monthly)
          }
        >
          <Select
            label="Room"
            value={rooms[i]}
            options={rooms}
            change={(x) => pick(rooms.indexOf(x))}
          />
          {slot.fields}
        </Flow>
      )}
    </div>
  );
}

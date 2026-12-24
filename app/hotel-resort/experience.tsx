"use client";
import { useState } from "react";

import "./brand.css";
import { Nav, Pic, Flow, Select, useReady } from "@/studio/ui";
import { day, run, stay, money, pretty } from "@/studio/math";
import { Model } from "@/studio/model";
import { Waves } from "lucide-react";
const rooms = ["Palm room", "Lagoon suite", "Pool villa"],
  rates = [4500, 6800, 9800],
  capacity = [2, 3, 4];
export default function Page() {
  const [i, pick] = useState(0),
    [a, start] = useState(""),
    [b, end] = useState(""),
    [guests, count] = useState("2"),
    [open, set] = useState(false);
  const ready = useReady(),
    min = ready ? day(1) : "",
    from = a || min,
    to = b || (ready ? day(3) : "");
  const { error, total, nights } = stay(
    from,
    to,
    +guests,
    capacity[i],
    rates[i],
    min,
  );
  const fields = (
    <>
      <label>
        Check in
        <input
          type="date"
          min={min}
          value={from}
          onChange={(e) => start(e.target.value)}
        />
      </label>
      <label>
        Check out
        <input
          type="date"
          min={min}
          value={to}
          onChange={(e) => end(e.target.value)}
        />
      </label>
      <Select
        label="Guests"
        value={guests}
        options={["1", "2", "3", "4"]}
        change={count}
      />
    </>
  );
  return (
    <div className="tide">
      <Nav
        id="hotel-resort"
        mark={
          <>
            <Waves /> Tidefold Retreat
          </>
        }
        links={["Rooms", "Island guide", "Terms"]}
        action={
          <a className="btn" href="#Stay">
            Plan a stay
          </a>
        }
      />
      <main id="main">
        <section className="lagoon">
          <Pic
            hero
            src="stay0"
            alt="Pool overlooking a palm-fringed lagoon"
            sizes="100vw"
          />
          <div>
            <small>MARARI · KERALA</small>
            <h1>On lagoon time</h1>
          </div>
        </section>
        <div id="Stay">
          {fields}
          <a className="btn" href="#Rooms">
            Compare rooms ↓
          </a>
        </div>
        <section className="wrap stack" id="Rooms">
          <h2>Choose your hideaway</h2>
          <p>
            Breakfast, pool access and taxes included. One ₹600 service fee per
            stay.
          </p>
          <div className="three">
            {rooms.map((r, n) => {
              const price = stay(from, to, +guests, capacity[n], rates[n], min);
              return (
                <article className="stack" key={r}>
                  <Pic src={"stay" + [2, 1, 3][n]} alt={r} />
                  <h3>{r}</h3>
                  <p>
                    {
                      [
                        "Garden veranda · King bed",
                        "Sea balcony · King & daybed",
                        "Private pool · Two bedrooms",
                      ][n]
                    }
                    <br />
                    Sleeps {capacity[n]} · {money(rates[n])} nightly
                  </p>
                  <div aria-live="polite">
                    {ready &&
                      (price.error ||
                        money(price.total) +
                          " for " +
                          price.nights +
                          " nights")}
                  </div>
                  <button
                    className="outline"
                    onClick={() => {
                      pick(n);
                      set(true);
                    }}
                  >
                    {price.error ? "Adjust stay" : "Choose " + r}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
        <section className="wrap duo" id="Island-guide">
          <Model subject="retreat">
            <svg
              viewBox="0 0 420 300"
              role="img"
              aria-label="Illustrated resort map with cottages north of pool and east of dining"
            >
              <rect width="420" height="300" fill="#a5dce4" />
              <ellipse cx="210" cy="150" rx="185" ry="118" fill="#ffdfa4" />
              {[95, 192, 289].map((x) => (
                <path
                  key={x}
                  transform={"translate(" + x + " 80)"}
                  d="M0 20L20 0L40 20V53H0Z"
                  fill="#b23452"
                />
              ))}
              <path
                d="M90 155H330M210 155V220"
                stroke="currentColor"
                fill="none"
                strokeDasharray="6"
              />
              <rect
                x="155"
                y="205"
                width="105"
                height="40"
                rx="20"
                fill="#67c4d2"
              />
              <g textAnchor="middle" fill="#093948">
                <text x="208" y="67">
                  Cottages
                </text>
                <text x="88" y="180">
                  Dining
                </text>
                <text x="208" y="231">
                  Pool
                </text>
                <text x="325" y="180">
                  Kayaks
                </text>
              </g>
            </svg>
          </Model>
          <div className="stack">
            <h2>Island guide</h2>
            <h3>7 am / Paddle out</h3>
            <p>
              Walk east to the jetty for a guided kayak loop. ₹800 per person,
              booked separately on arrival.
            </p>
            <h3>7 pm / The west deck</h3>
            <p>
              Banana-leaf fish and coconut rice at our open-air kitchen. Dinner
              from ₹650 per person.
            </p>
          </div>
        </section>
      </main>
      <footer id="Terms">
        <h3>Tidefold Retreat</h3>
        <p>
          Arrive from 2 pm · Leave by 11 am. Cancel free until 48 hours before
          arrival. Later cancellations cost one night’s room rate. Sample stays
          are limited to 30 nights.
        </p>
      </footer>
      {open && (
        <Flow
          title="Your stay"
          error={error}
          close={() => set(false)}
          reset={() => {
            start("");
            end("");
            count("2");
            pick(0);
          }}
          result="No room was booked or card charged."
          summary={
            <>
              {rooms[i]} · {guests} guests · {from} to {to}
              <br />
              {run(nights).map((n) => (
                <div key={n}>
                  {pretty(day(n, new Date(from + "T12:00:00")))} ·{" "}
                  {money(rates[i])}
                </div>
              ))}
              Service fee ₹600
              <br />
              Total {money(total)}
            </>
          }
        >
          <Select
            label="Room"
            value={rooms[i]}
            options={rooms}
            change={(x) => pick(rooms.indexOf(x))}
          />
          {fields}
        </Flow>
      )}
    </div>
  );
}

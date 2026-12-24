"use client";
import { useState } from "react";
import "@fontsource-variable/fraunces";
import "./brand.css";
import { Nav, Pic, Flow, Select, Picks, dates, useReady } from "@/studio/ui";
import { money } from "@/studio/math";
const dishes = [
    "Smoked paneer makhani",
    "Corn & curry leaf bhajji",
    "Mango kulfi",
  ],
  prices = [420, 240, 190],
  descs = [
    "Clay-oven paneer in a tomato gravy finished with cream. Served with naan. Contains dairy, cashews and wheat.",
    "Sweetcorn in gram flour with a mint chutney. Chilli on the side.",
    "Slow-set milk, Alphonso pulp and crushed pistachio. Contains dairy and nuts.",
  ];
const times = ["6 pm", "7 pm", "8 pm", "9 pm"];
function Chilli() {
  return (
    <svg
      viewBox="0 0 120 64"
      width="100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M3 47Q33 62 68 20T100 38Q53 76 3 47M77 14l3 13 12-5 2 12 11-2M95 19q2-15 21-14M37 52q17-3 28-15m3-3 5-6" />
    </svg>
  );
}
export default function Page() {
  const [i, pick] = useState(0),
    [filter, setF] = useState(0),
    [open, set] = useState(false),
    [d, setD] = useState(0),
    [size, party] = useState("2"),
    [time, at] = useState(times[0]);
  const days = useReady() ? dates() : ["Tomorrow"],
    full = time === times[1];
  const book = (
    <button className="btn" onClick={() => set(true)}>
      Reserve a table
    </button>
  );
  return (
    <div className="tamarind">
      <Nav
        id="restaurant"
        mark="Tamarind Table"
        links={["Menu", "Kitchen", "Visit"]}
        action={book}
      />
      <main id="main">
        <section className="feast">
          <Pic
            hero
            src="food0"
            alt="Smoked paneer with naan on a brass plate"
            sizes="100vw"
          />
          <div>
            <Chilli />
            <h1>
              Pass the
              <br />
              <i>good stuff.</i>
            </h1>
            <a href="#Menu" className="btn">
              Explore the menu ↓
            </a>
          </div>
        </section>
        <section id="Menu" className="wrap stack">
          <h2>
            At the market <Chilli />
          </h2>
          <Picks
            label="Diet"
            items={["All dishes", "Vegan", "Dessert"]}
            value={filter}
            change={(x) => {
              setF(x);
              pick(x);
            }}
          />
          <div className="duo">
            <div aria-live="polite">
              {dishes.map((x, n) =>
                !filter || filter === n ? (
                  <button
                    key={x}
                    className="dish"
                    aria-pressed={i === n}
                    onClick={() => pick(n)}
                  >
                    <b>
                      {x} · {money(prices[n])}
                    </b>
                    <span>
                      {
                        [
                          "Vegetarian · Main",
                          "Vegan · Seasonal",
                          "Vegetarian · Dessert",
                        ][n]
                      }{" "}
                      ↗
                    </span>
                    {n === i && <span>{descs[i]}</span>}
                  </button>
                ) : null,
              )}
              {book}
            </div>
            <Pic src={"food" + i} alt={dishes[i]} />
          </div>
        </section>
        <section className="duo wrap" id="Kitchen">
          <Pic src="food3" alt="Chef Reva in the kitchen" />
          <div className="stack">
            <small>NOTES FROM OUR KITCHEN</small>
            <h2>One pan of corn, three generations.</h2>
            <p>
              Chef Reva’s grandmother fried the first batch in a little iron
              kadai by the window. Reva still buys the cobs early, grates them
              by hand and saves the crispest edges for the kitchen team.
            </p>
          </div>
        </section>
      </main>
      <footer className="duo" id="Visit">
        <div className="stack">
          <h2>Stay for supper</h2>
          <p>
            Daily · 6 pm – 11 pm
            <br />
            Market Lane, Jaipur. From the clock tower, walk east and turn right
            at the flower stall.
          </p>
          {book}
        </div>
        <svg
          viewBox="0 0 400 170"
          role="img"
          aria-label="Illustrative map from clock tower via flowers to the restaurant"
        >
          <path
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            strokeDasharray="6"
            d="M42 70H280V130H350"
          />
          <circle cx="350" cy="130" r="11" fill="orange" />
          <g fill="currentColor" fontSize="17">
            <text x="8" y="54">
              ◷ Clock tower
            </text>
            <text x="240" y="54">
              ✿ Flowers
            </text>
            <text x="87" y="136">
              Tamarind Table →
            </text>
          </g>
        </svg>
      </footer>
      {open && (
        <Flow
          title="Supper reservation"
          close={() => set(false)}
          reset={() => {
            at(times[0]);
            party("2");
            setD(0);
          }}
          result="No table was reserved."
          error={full ? "7 pm is full. We have space at 8 pm." : ""}
          summary={days[d] + " · " + time + " · Party of " + size}
        >
          <Select
            label="Date"
            options={days}
            value={days[d]}
            change={(x) => setD(days.indexOf(x))}
          />
          <Select
            label="Party size"
            options={["1", "2", "3", "4", "5", "6"]}
            value={size}
            change={party}
          />
          <Select
            label="Time"
            options={times}
            display={(x) => (x === "7 pm" ? "7 pm · Full" : x)}
            value={time}
            change={at}
          />
          {full && (
            <button className="outline" onClick={() => at("8 pm")}>
              Switch to 8 pm
            </button>
          )}
        </Flow>
      )}
    </div>
  );
}

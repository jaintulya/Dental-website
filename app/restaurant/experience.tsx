"use client";
import { useState } from "react";

import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/fraunces";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Fire() {
  const [dish, set] = useState(0);
  const plate = [entries[0], entries[2], entries[4]][dish];
  return (
    <section className="fire">
      <div>
        <small>THE KITCHEN　 /　 0{dish + 1}</small>
        <h1>
          {["From the", "Rice &", "Sweet"][dish]}
          <br />
          <i>{["embers.", "spice.", "mango."][dish]}</i>
        </h1>
        <a className="btn" href={"/" + g.id + "/menu"}>
          Read the menu ↓
        </a>
      </div>
      <figure key={dish}>
        <Pic
          hero
          sizes="(max-width:700px) 100vw,60vw"
          src={plate.img}
          alt={plate.name}
        />
        <figcaption>
          <a href={"/" + g.id + "/dishes/" + plate.slug}>
            {plate.name}　/　{plate.price} ↗
          </a>
        </figcaption>
      </figure>
      <div className="seasoning">
        <Picks
          label="Kitchen story"
          value={dish}
          change={set}
          items={["Grill", "Rice", "Ice"]}
        />
        <p aria-live="polite">
          {
            [
              "A squeeze of lime cuts through the smoke of paneer lifted straight off the coals.",
              "Break the seal at the table for the first rush of saffron and mint.",
              "We fold ripe mango through reduced milk and finish with crushed pistachios.",
            ][dish]
          }
        </p>
      </div>
    </section>
  );
}
function Menu() {
  const [q, search] = useState(""),
    [n, set] = useState(0);
  const groups = [
    "All",
    "Vegan",
    "Vegetarian",
    "Grilled",
    "Small plates",
    "Mains",
    "Dessert",
    "Drinks",
  ];
  const found = entries.filter(
    (x) =>
      (!n ||
        x.extra.includes(groups[n]) ||
        (groups[n] === "Vegetarian" && x.extra.includes("Vegan"))) &&
      (x.name + x.desc).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <section className="wrap stack">
      <small>LUNCH 12–3 PM　 /　 DINNER 6–11 PM</small>
      <h2>What looks good?</h2>
      <a className="lineLink" href={"/" + g.id + "/contact"}>
        Enquire about a table ↗
      </a>
      <label>
        Search the menu
        <input
          type="search"
          value={q}
          onChange={(e) => search(e.target.value)}
          placeholder="Try lime or rice"
        />
      </label>
      <Picks value={n} items={groups} change={set} label="Menu filter" />
      <div aria-live="polite">
        {found.map((x) => (
          <a
            className="plate"
            key={x.slug}
            href={"/" + g.id + "/dishes/" + x.slug}
          >
            <Pic
              src={x.img}
              alt={x.name}
              sizes="(max-width: 700px) 22vw, 13vw"
            />
            <div>
              <h3>{x.name}</h3>
              {x.desc}
              <br />
              <small>{x.extra}</small>
            </div>
            <b>{x.price} ↗</b>
          </a>
        ))}
        {!found.length && (
          <button
            className="outline"
            onClick={() => {
              search("");
              set(0);
            }}
          >
            No dishes found · Reset
          </button>
        )}
      </div>
    </section>
  );
}
function Tasting() {
  const [i, set] = useState(0);
  const cards = [entries[0], entries[2], entries[4]];
  return (
    <section className="wrap duo tasting">
      <div className="courses">
        {cards.map((x, n) => {
          const pos = ((n - i + 4) % 3) - 1;
          return (
            <button
              key={x.name}
              aria-pressed={i === n}
              aria-label={x.name}
              onClick={() => set(n)}
              style={{
                transform:
                  "translateX(" +
                  pos * 46 +
                  "%) rotateY(" +
                  pos * -42 +
                  "deg) translateZ(" +
                  Math.abs(pos) * -80 +
                  "px)",
                zIndex: i === n ? 2 : 1,
              }}
            >
              <Pic
                src={x.img}
                alt={x.name}
                sizes="(max-width: 700px) 49vw, 24vw"
              />
            </button>
          );
        })}
      </div>
      <div className="stack">
        <small>THREE COURSES　 /　 0{i + 1}</small>
        <h2>{cards[i].name}</h2>
        <p>
          {cards[i].desc} · {cards[i].price}
        </p>
        <Picks
          label="Course"
          items={["Start", "Main", "Sweet"]}
          value={i}
          change={set}
        />
      </div>
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={<Fire />}
      tool={<Menu />}
      where="menu"
      second={<Tasting />}
      other="signatures"
    />
  );
}

"use client";
import { useState } from "react";

import { Pic, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";

import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Daylight() {
  const [i, set] = useState(0);
  return (
    <section className="lagoon">
      <Pic
        key={i}
        src={["stay0", "retreat0", "retreat3"][i]}
        hero
        sizes="100vw"
        alt={["Lagoon pool", "Dining deck", "Sunset beach"][i]}
      />
      <div>
        <small>
          {
            [
              "07:30　 /　 POOLSIDE",
              "12:30　 /　 THE DECK",
              "18:00　 /　 THE SHORE",
            ][i]
          }
        </small>
        <h1>Island Retreat</h1>
        <a href="#Suites" className="btn">
          Find your room ↓
        </a>
      </div>
      <Picks
        label="Time on the island"
        value={i}
        change={set}
        items={["Morning", "Lunch", "Sunset"]}
      />
    </section>
  );
}
function Suites() {
  const [i, set] = useState(0);
  return (
    <section id="Suites" className="wrap duo">
      <div className="stack">
        <h2>Room for…</h2>
        <Picks
          label="Party size"
          items={["Two", "Three", "Four"]}
          value={i}
          change={set}
        />
        <h3>{entries[i].name}</h3>
        <p>
          {entries[i].desc} {entries[i].price}
        </p>
        <a
          className="lineLink"
          href={"/hotel-resort/details/" + entries[i].slug}
        >
          Inside the room ↗
        </a>
      </div>
      <Pic src={entries[i].img} alt={entries[i].name} />
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={<Daylight />}
      tool={<Suites />}
      where="rooms"
      second={
        <section className="wrap duo">
          <div>
            <h2>From shore to shore</h2>
            <p>
              07:30 · Guided paddle
              <br />
              16:00 · Palm walk
              <br />
              18:00 · Sunset tea
            </p>
          </div>
          <Model subject="retreat">
            <Pic src="retreat2" alt="Lagoon kayaks" />
          </Model>
        </section>
      }
      other="experiences"
    />
  );
}

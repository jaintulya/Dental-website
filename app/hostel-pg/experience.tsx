"use client";
import { useState } from "react";
import { Ask } from "@/studio/site";
import { Pic } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";

import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Rooms() {
  const [i, set] = useState(1);
  return (
    <>
      <div className="availability" aria-label="Occupancy" role="group">
        {entries.map((x, n) => (
          <button key={n} onClick={() => set(n)} aria-pressed={i === n}>
            <b>{x.name}</b>
            <small aria-hidden="true">{"● ".repeat(n + 1)}</small>
            <span>{x.price}</span>
          </button>
        ))}
      </div>
      <section className="roomtour">
        <Pic key={i} hero src={entries[i].img} alt={entries[i].name} />
        <div className="stack">
          <h2>{entries[i].name}</h2>
          <p>{entries[i].desc}</p>
          <b>Refundable deposit · ₹{["16,000", "12,000", "9,000"][i]}</b>
          <Ask g={g} item={entries[i].name} />
        </div>
      </section>
    </>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <section className="station">
          <h1>
            Shared <br />
            Living.
          </h1>
          <div>
            XYZ City · Furnished rooms
            <br />
            Meals included ↓
          </div>
        </section>
      }
      tool={<Rooms />}
      where="rooms"
      second={
        <section className="wrap duo">
          <Pic src="living3" alt="Meal hall" />
          <div>
            <h2>Kitchen hours</h2>
            <p>
              07:00 – 09:00　 Breakfast
              <br />
              19:00 – 21:00　 Dinner
              <br />
              Until 22:00　 Resident kitchen
            </p>
          </div>
        </section>
      }
      other="amenities"
    />
  );
}

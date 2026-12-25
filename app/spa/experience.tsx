"use client";
import { useState } from "react";
import { Ask } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/cormorant-garamond";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Pause() {
  const [i, set] = useState(1),
    [m, pick] = useState(0);
  return (
    <section className="wrap duo" id="pause">
      <div className="stack">
        <h2>How long can you stay?</h2>
        <Picks
          label="Duration"
          items={["30 min", "60 min", "90 min"]}
          value={i}
          change={set}
        />
        <Picks
          label="Atmosphere"
          items={["Silence", "Soft music"]}
          value={m}
          change={pick}
        />
        <h3>{entries[i].name}</h3>
        <p>
          {entries[i].desc} {entries[i].price}
        </p>
        <Ask
          g={g}
          item={entries[i].name + (m ? " with music" : " in silence")}
        />
      </div>
      <Pic key={i} src={entries[i].img} alt={entries[i].name} />
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <section className="surface">
          <Pic hero src="water0" alt="Still pool" />
          <div>
            <small>THE DAY SPA</small>
            <span className="ripple" aria-hidden="true" />
            <h1>
              A little time
              <br />
              <i>to yourself.</i>
            </h1>
            <a className="btn" href="#pause">
              Choose a ritual
            </a>
          </div>
        </section>
      }
      tool={<Pause />}
      where="treatments"
    />
  );
}

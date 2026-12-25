"use client";
import { useState } from "react";
import { Ask } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/bodoni-moda";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Chair() {
  const [i, set] = useState(0),
    [gloss, toggle] = useState(false);
  return (
    <section className="wrap duo">
      <div className="stack">
        <h2>In the chair</h2>
        <Picks
          label="Shape"
          items={["Sharp", "Soft", "Curly"]}
          value={i}
          change={set}
        />
        <p>{entries[i].desc}</p>
        <label>
          <input
            type="checkbox"
            checked={gloss}
            onChange={() => toggle(!gloss)}
          />{" "}
          Add a gloss finish
        </label>
        <strong aria-live="polite">
          {45 + 15 * i + (gloss ? 15 : 0)} minutes · ₹
          {[1400, 1700, 2100][i] + (gloss ? 500 : 0)}
        </strong>
        <Ask g={g} item={entries[i].name + (gloss ? " with gloss" : "")} />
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
        <>
          <h1>
            Hair <i>Studio</i>
          </h1>
          <div className="edition">
            <span>THE CUT EDIT　/　XYZ CITY</span>
            <span>VOL. 01</span>
          </div>
          <section className="looks">
            {entries.map((x, i) => (
              <a key={x.slug} href={"/salon/details/" + x.slug}>
                <Pic hero={!i} src={x.img} alt={x.name} />
                <span>
                  0{i + 1}　{x.name} ↗
                </span>
                {x.price}
              </a>
            ))}
          </section>
        </>
      }
      tool={<Chair />}
      where="services"
    />
  );
}

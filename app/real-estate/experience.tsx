"use client";
import { useState } from "react";
import { Album } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";
import { Plan } from "@/studio/plan";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Finder() {
  const [bed, set] = useState(0),
    [limit, max] = useState(0),
    [pair, choose] = useState<number[]>([]);
  const matches = entries
    .map((x, i) => ({ ...x, i }))
    .filter(
      ({ beds, priceLakh }) =>
        (!bed || bed === beds) &&
        (!limit || priceLakh <= [0, 60, 100, 150][limit]),
    );
  return (
    <section id="Homes" className="stack">
      <h2>Find a home</h2>
      <div className="criteria">
        <Picks
          label="Bedrooms"
          items={["Any size", "1 bed", "2 beds", "3 beds"]}
          value={bed}
          change={set}
        />
        <Picks
          label="Budget"
          items={["All budgets", "≤ ₹60L", "≤ ₹1Cr", "≤ ₹1.5Cr"]}
          value={limit}
          change={max}
        />
      </div>
      <p role="status">
        {matches.length} matches　 /　 Compare {pair.length} of 2
      </p>
      {!matches.length && (
        <button
          className="outline"
          onClick={() => {
            set(0);
            max(0);
          }}
        >
          No matches · Clear filters
        </button>
      )}
      {pair.map((i) => (
        <button
          className="outline"
          key={i}
          onClick={() => choose(pair.filter((n) => n !== i))}
        >
          {entries[i].name} · {entries[i].desc} · {entries[i].price} ·{" "}
          {entries[i].status} ×
        </button>
      ))}
      <div className="catalog">
        {matches.map((x) => (
          <article key={x.slug}>
            <a href={"/real-estate/properties/" + x.slug}>
              <Pic hero={x.i === 0} src={x.img} alt={x.name} />
              <h3>{x.name} ↗</h3>
              {x.desc}
              <small>
                {x.status} · {x.neighbourhood}
              </small>
              <p>{x.price}</p>
            </a>
            <button
              className="outline"
              aria-pressed={pair.includes(x.i)}
              disabled={pair.length === 2 && !pair.includes(x.i)}
              onClick={() =>
                choose(
                  pair.includes(x.i)
                    ? pair.filter((n) => n !== x.i)
                    : [...pair, x.i],
                )
              }
            >
              {pair.includes(x.i) ? "Remove from comparison" : "Compare"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <section className="finder">
          <h1>
            Property <br />
            Index<span>.</span>
          </h1>
          {entries.length > 0 && (
            <a
              className="spotHome"
              href={"/" + g.id + "/properties/" + entries[0].slug}
            >
              <Pic src={entries[0].img} hero alt={entries[0].name} />
              <strong>01 / Featured　 {entries[0].name} ↗</strong>
            </a>
          )}
          <p>{entries.length} residences</p>
        </section>
      }
      tool={<Finder />}
      where="listings"
      second={
        <>
          <section className="wrap duo elevationStudy">
            <Model subject="facade">
              <Pic src="home0" alt="Balconies shaded by trees" />
            </Model>
            <div className="stack">
              <small>BUILDING STUDY　 /　 SECTION 01</small>
              <h2>Beyond the facade</h2>
              <p>
                Trace the balconies and timber screens as the floors come
                together. The model is illustrative. Explore the residence to
                see its floor plan.
              </p>
              <a
                className="lineLink"
                href={"/" + g.id + "/properties/the-balcony"}
              >
                See The Balcony ↗
              </a>
            </div>
          </section>
          <section className="wrap stack">
            <h2>Outdoor living</h2>
            <Album photos={g.album.slice(0, 3)} />
          </section>
        </>
      }
      other="featured"
      tail={
        <section className="wrap duo">
          <div>
            <h2>Floor study</h2>
            <p>
              See how the rooms connect in this illustrative layout. Switch to a
              sample apartment exterior to compare balcony depth, privacy
              screens and sight lines from the street.
            </p>
          </div>
          <Model subject="facade">
            <Plan
              beds={entries[props.detail ?? 0]?.beds ?? 1}
              variant={props.detail}
            />
          </Model>
        </section>
      }
    />
  );
}

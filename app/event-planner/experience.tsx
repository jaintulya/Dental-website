"use client";
import { useState } from "react";
import { Ask, Notes } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/cormorant-garamond";
import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Invitation() {
  const [manual, set] = useState<boolean | null>(null);
  const [passed, setPassed] = useState(false);
  const open = manual ?? passed;
  return (
    <Scene name="partyPost" travel={87} onHalf={setPassed}>
      <section className="invitation" data-open={manual ?? "auto"}>
        <Pic hero src="party0" alt="" cls="partyBackdrop" sizes="100vw" />
        <div className="inviteCopy">
          <h1>
            Make it
            <br />
            <i>an occasion.</i>
          </h1>
          <p>
            Weddings, dinners and launches, from the first invitation to the
            last dance.
          </p>
          <a className="btn" href={"/" + g.id + "/portfolio"}>
            See the celebrations ↗
          </a>
        </div>
        <button
          className="inviteBook"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          <Pic hero src="venue1" alt="Dancing under the lights" />
          <span aria-hidden="true" className="vellum" />
          <span className="inviteLeaf">
            <Pic hero src="venue0" alt="A garden dinner" />
            <b>
              Garden
              <br />
              Party
            </b>
            <em aria-hidden="true">✳</em>
          </span>
          <span className="rsvp">
            {open ? "Close invitation ×" : "Open invitation ↗"}
          </span>
        </button>
      </section>
    </Scene>
  );
}
function Themes() {
  const [i, set] = useState(0);
  return (
    <section className="wrap duo">
      <Pic
        key={i}
        src={["venue0", "party1", "party2"][i]}
        alt="Selected table setting"
      />
      <div className="stack">
        <small>Event styling</small>
        <h2>Set the mood</h2>
        <Picks
          label="Theme"
          items={["Botanical", "Candlelit", "Modern"]}
          value={i}
          change={set}
        />
        <p>
          {
            [
              "White linen, branches overhead and long open tables.",
              "Low roses and pools of warm light keep the conversation close.",
              "Sculptural panels and violet lighting give presentations a clear focal point.",
            ][i]
          }
        </p>
        <Ask
          g={g}
          item={
            ["Botanical wedding", "Candlelit supper", "Modern reception"][i]
          }
        />
      </div>
    </section>
  );
}
function RunSheet({ event = 0 }: { event?: number }) {
  const [i, pick] = useState(event);
  const notes = [
    [
      "Chilled drinks and a seating chart greet guests at the gate.",
      "The musicians take their cue as the couple steps into the courtyard.",
      "Lanterns light the route from the arches to dinner.",
      "The tables nearest the stage move aside for dancing.",
    ],
    [
      "Serve tea beside the garden path as the family arrives.",
      "Gather three generations on the terrace before the sun drops.",
      "Low roses and glass votives leave a clear view across the table.",
      "The host invites a toast before the cake is cut.",
    ],
    [
      "Check the lights, microphones and reveal cue with the stage crew.",
      "Welcome guests into the foyer and hand out programme cards.",
      "The centre curtain lifts as the house lights dim.",
      "Open the side aisles so guests can try the product.",
    ],
  ];
  const moments = [
    [
      ["16:30", "Drinks by the gate"],
      ["17:30", "Vows under the arches"],
      ["19:00", "Dinner in the courtyard"],
      ["21:00", "The first dance"],
    ],
    [
      ["17:00", "Tea in the garden"],
      ["18:00", "Family portraits"],
      ["19:00", "Candles lit for dinner"],
      ["20:30", "Cake and toasts"],
    ],
    [
      ["15:30", "Stage and sound check"],
      ["16:30", "Guest reception"],
      ["17:00", "The reveal"],
      ["18:00", "Hands-on demonstrations"],
    ],
  ];
  return (
    <section className="runSheet wrap">
      <div>
        <small>Sample timeline</small>
        <h2>
          From arrival
          <br />
          <i>to encore.</i>
        </h2>
        <Picks
          items={["Wedding", "Supper", "Launch"]}
          label="Event timeline"
          value={i}
          change={pick}
        />
        <ol aria-live="polite">
          {moments[i].map(([time, title], j) => (
            <li key={i + "-" + time}>
              <details name="event-timing">
                <summary>
                  <b>{time}</b>
                  {title}
                </summary>
                <p>{notes[i][j]}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
      <figure>
        <Pic
          key={i}
          src={["party3", "events3", "events0"][i]}
          alt={entries[i].name}
        />
        <figcaption>{entries[i].desc}</figcaption>
      </figure>
    </section>
  );
}

export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={<Invitation />}
      tool={<Themes />}
      insert={
        !props.section || ["process", "about"].includes(props.section) ? (
          <RunSheet event={props.detail} />
        ) : null
      }
      where="services"
      second={
        <Notes
          title="The production diary"
          rows={[
            [
              "Walkthrough",
              "Check guest routes, weather cover and access for suppliers.",
            ],
            [
              "Design table",
              "Review fabric, flowers and a full place setting together.",
            ],
            [
              "Production",
              "A single running order brings the kitchen, lighting and music teams together.",
            ],
          ]}
        />
      }
      other="process"
    />
  );
}

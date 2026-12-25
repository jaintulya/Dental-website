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
const g = { ...config, items: entries, pages } as unknown as Edition;
function Invitation() {
  const [open, set] = useState(false);
  return (
    <section className="invitation" data-open={open}>
      <div className="inviteCopy">
        <small>EVENT PLANNING　 /　 XYZ CITY</small>
        <h1>
          Make it
          <br />
          <i>an occasion.</i>
        </h1>
        <p>
          Weddings, dinners and launches, from the first invitation to the last
          dance.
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
        <span className="inviteLeaf">
          <Pic hero src="venue2" alt="Garden venue" />
          <b>
            Garden
            <br />
            Party
          </b>
          <em>✳</em>
        </span>
        <span className="rsvp">
          {open ? "Close invitation ×" : "Open invitation ↗"}
        </span>
      </button>
    </section>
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
        <small>THE DESIGN EDIT</small>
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
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={<Invitation />}
      tool={<Themes />}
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

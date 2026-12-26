"use client";
import { useState } from "react";

import { Pic, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";
import { Plan } from "@/studio/plan";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/cormorant-garamond";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Materials() {
  const [i, set] = useState(0);
  return (
    <section className="wrap duo">
      <Pic src="room3" alt="Material samples" />
      <div className="stack">
        <h2>Material library</h2>
        <Picks
          label="Texture"
          value={i}
          change={set}
          items={["Oak", "Stone", "Cane"]}
        />
        <div
          style={{
            background: ["#bd936c", "#cdc9bb", "#a97840"][i],
            height: 70,
          }}
        />
        <p>
          {
            [
              "Quarter-sawn grain keeps long cabinet runs visually quiet.",
              "A honed worktop softens the reflection from task lighting.",
              "Open weave screens the wardrobe while letting air circulate.",
            ][i]
          }
        </p>
      </div>
    </section>
  );
}
function Layers({ room }: { room: number }) {
  const [split, set] = useState(36);
  return (
    <section className="wrap stack">
      <h2>From plan to finish</h2>
      <div className="roomReveal">
        <Pic src={entries[room].img} alt={entries[room].name} />
        <div style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}>
          <svg
            viewBox="0 0 800 420"
            aria-label="Illustrated empty room before furnishing"
            role="img"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0L180 80H620L800 0M0 420L180 300H620L800 420M180 80V300M620 80V300M0 406L180 291H620L800 406"
              stroke="currentColor"
              fill="none"
            />
            <g
              fill="#f9f3d8"
              stroke="currentColor"
              transform={"translate(" + (210 + room * 94) + " 106)"}
            >
              <rect width="176" height="146" />
              <path d="M88 0V146M0 86H176" />
            </g>
            {Array.from({ length: 10 }, (_, i) => (
              <path
                key={i}
                d={"M" + (180 + i * 48) + " 300L" + i * 89 + " 420"}
                stroke="currentColor"
                opacity=".3"
              />
            ))}
          </svg>
        </div>
        <span style={{ left: split + "%" }} />
      </div>
      <label>
        Empty room sketch / Finished space
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
    </section>
  );
}
export default function Page(props: Props) {
  const [room, choose] = useState(0);
  return (
    <Book
      {...props}
      g={g}
      hero={
        <header className="journal">
          <h1>
            Interior
            <br />
            <i>Studio</i>
          </h1>
          <p>
            Selected rooms
            <br />
            01 — 03
          </p>
        </header>
      }
      tool={
        <>
          {props.section && (
            <div className="wrap">
              <Picks
                label="Room"
                items={["All rooms", "Living", "Kitchen", "Bedroom"]}
                value={room}
                change={choose}
              />
            </div>
          )}
          <section id="Projects">
            {entries.map((x, i) =>
              room && room !== i + 1 ? null : (
                <a key={x.slug} href={"/" + g.id + "/projects/" + x.slug}>
                  <Pic hero={!i} src={x.img} alt={x.name} />
                  <span>
                    0{i + 1}　{x.name} ↗
                  </span>
                </a>
              ),
            )}
          </section>
          {!props.section && (
            <section className="wrap duo roomStudy">
              <div className="stack">
                <small>SPATIAL STUDY　/　01</small>
                <h2>From plan to room.</h2>
                <p>
                  Follow the path from the lounge to the sleeping space. A low
                  partition keeps the window light moving through this
                  illustrative apartment.
                </p>
                <a
                  className="lineLink"
                  href={"/" + g.id + "/projects/oak-sitting-room"}
                >
                  Explore the oak sitting room ↗
                </a>
              </div>
              <Model subject="apartment">
                <Plan />
              </Model>
            </section>
          )}
        </>
      }
      where="projects"
      second={<Materials />}
      other="process"
      tail={
        <>
          <Layers room={props.detail ?? 0} />
          <section className="wrap duo">
            <div className="stack">
              <h2>Room proportions</h2>
              <p>
                A sample one-bedroom layout and furnished model for exploring
                scale.
              </p>
              <Plan variant={props.detail} />
            </div>
            <Model subject="apartment">
              <Pic src={entries[props.detail ?? 0].img} alt="Room study" />
            </Model>
          </section>
        </>
      }
    />
  );
}

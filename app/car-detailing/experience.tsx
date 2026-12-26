"use client";
import { useState } from "react";

import { Pic } from "@/studio/ui";
import { Model } from "@/studio/model";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Hood() {
  const [x, set] = useState(68);
  return (
    <section
      className="hood"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && e.target === e.currentTarget) {
          const b = e.currentTarget.getBoundingClientRect();
          set(Math.round((100 * (e.clientX - b.left)) / b.width));
        }
      }}
    >
      <Pic
        hero
        sizes="100vw"
        src="motor0"
        alt="Car under inspection lighting"
      />
      <span className="beam" style={{ left: x - 9 + "%" }} />
      <div>
        01 / SURFACE CARE
        <h1>
          Detail
          <br />
          <span>Works</span>
        </h1>
      </div>
      <label>
        Move inspection light
        <input type="range" value={x} onChange={(e) => set(+e.target.value)} />
      </label>
    </section>
  );
}
function Finish() {
  const [x, set] = useState(50);
  return (
    <section className="wrap duo polish">
      <div className="wipe">
        <Pic src="motor1" alt="Polished paint" />
        <div style={{ width: x + "%" }} />
      </div>
      <div className="stack">
        <h2>Read the reflection.</h2>
        <label>
          Simulated haze / Polished
          <input
            type="range"
            value={x}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={<Hood />}
      tool={<Finish />}
      where="gallery"
      second={
        <section className="wrap duo">
          <h2>Under the coating</h2>
          <Model subject="paint">
            <Pic src="motor2" alt="Paint correction" />
          </Model>
        </section>
      }
      other="services"
    />
  );
}

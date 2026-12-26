"use client";
import { useState } from "react";

import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Quiz() {
  const [i, set] = useState(-1);
  return (
    <figure className="stack">
      <strong>01　/　Find the missing side</strong>
      <svg
        viewBox="0 0 280 144"
        role="img"
        aria-label="Right triangle, legs three and four"
      >
        {i === 0 && (
          <g className="answerGrid">
            {Array.from({ length: 25 }, (_, n) => (
              <rect
                x={198 + 14 * (n % 5)}
                y={12 + 14 * Math.floor(n / 5)}
                width="12"
                height="12"
                key={n}
                fill={n < 9 ? "#6435d7" : "#f3b60b"}
              />
            ))}
          </g>
        )}
        <path
          className="tri"
          d="M60 15V120H200Z M60 105h15v15"
          stroke="currentColor"
          fill="#eeeafa"
          strokeWidth="3"
        />
        <text x="34" y="75">
          3
        </text>
        <text x="125" y="140">
          4
        </text>
        <text x="148" y="60">
          {i === 0 ? "5" : "?"}
        </text>
      </svg>
      <Picks
        label="Hypotenuse"
        items={["5", "6", "7"]}
        value={i}
        change={set}
      />
      <p role="status">
        {i < 0
          ? "Choose a length."
          : i
            ? "Try again. Square each leg, then add."
            : "Exactly! 3² + 4² = 25 = 5²."}
      </p>
      {i === 0 && (
        <a className="lineLink" href={"/" + g.id + "/details/geometry-lab"}>
          Explore the geometry lab ↗
        </a>
      )}
    </figure>
  );
}
function Time() {
  const [i, set] = useState(0);
  return (
    <section className="wrap stack" id="Batches">
      <h2>After school or before?</h2>
      <Picks
        label="Batch"
        items={["Classroom", "Online"]}
        value={i}
        change={set}
      />
      <h3>{i ? "Mon / Wed / Fri · 16:30" : "Tue / Thu · 07:00"}</h3>
      <p>
        {i
          ? "40 minutes · live group and shared whiteboard"
          : "60 minutes · ten desks and a practical bench"}
      </p>
    </section>
  );
}
export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <section id="Lesson" className="wrap duo">
          <div className="stack">
            <small>SMALL GROUP TUITION</small>
            <h1>
              Work it
              <br />
              <mark>out.</mark>
            </h1>
            <p>Maths and physics, one worked example at a time.</p>
            <a className="btn" href="#Batches">
              Explore batches ↓
            </a>
          </div>
          <Quiz />
        </section>
      }
      tool={<Time />}
      where="batches"
      second={
        <section className="wrap duo">
          <Pic src="study3" alt="Geometry workbook" />
          <div>
            <h2>In the workbook</h2>
            <p>
              Sketch a right triangle, calculate its longest side, then check
              with a ruler. The next exercise hides a shorter side instead.
            </p>
          </div>
        </section>
      }
      other="courses"
    />
  );
}

"use client";
import { useState } from "react";
import { Terrain } from "@lucasmarkes/hairline/react";

import { Pic, Picks } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Quiz() {
  const [hint, reveal] = useState(false);
  const [i, set] = useState(-1);
  return (
    <figure className="stack">
      <div className="quizHeading">
        <strong>Find the missing side</strong>
        <button aria-expanded={hint} onClick={() => reveal(!hint)}>
          {hint ? "Hide hint" : "Hint"}
        </button>
      </div>
      {hint && (
        <p className="mathHint">
          Square the two shorter sides. Add 9 and 16, then find the square root.
        </p>
      )}
      <svg
        viewBox="0 0 280 144"
        role="img"
        aria-label={
          i === 0
            ? "Right triangle with sides three, four and five"
            : "Right triangle, legs three and four"
        }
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
function Geometry() {
  const [side, set] = useState(3);
  const [face, turn] = useState(false);
  return (
    <section className="solidLab wrap duo">
      <div className="stack">
        <small>Geometry lab</small>
        <h2>Inside a cube.</h2>
        <p>
          Choose an edge length. Each face is a square, and six squares cover
          the whole cube.
        </p>
        <Picks
          label="Edge length"
          items={["2 cm", "3 cm", "4 cm"]}
          value={side - 2}
          change={(i) => set(i + 2)}
        />
        <div aria-live="polite">
          <p>
            Surface area　6 × {side}² = <b>{6 * side ** 2} cm²</b>
          </p>
          <p>
            Volume　{side}³ = <b>{side ** 3} cm³</b>
          </p>
        </div>
        <a href={"/" + g.id + "/details/geometry-lab"} className="lineLink">
          See the four-week lab ↗
        </a>
      </div>
      <button
        className="labBench"
        onClick={() => turn(!face)}
        aria-pressed={face}
      >
        <span
          className="cubeSolid"
          style={{
            transform:
              "rotateX(" +
              (face ? 0 : -22) +
              "deg) rotateY(" +
              (face ? 90 : 32) +
              "deg) scale(" +
              side / 4 +
              ")",
          }}
        >
          {[
            "Y(0deg)",
            "Y(90deg)",
            "Y(180deg)",
            "Y(-90deg)",
            "X(90deg)",
            "X(-90deg)",
          ].map((r, i) => (
            <span
              aria-hidden="true"
              key={r}
              style={{
                transform: "rotate" + r + " translateZ(var(--half))",
                backgroundSize: 100 / side + "% " + 100 / side + "%",
              }}
            >
              {i === 3 && face ? side + " × " + side : ""}
            </span>
          ))}
        </span>
        <b>{face ? "Turn to see the cube" : "Turn to see one face"} ↻</b>
      </button>
      <aside className="geometrySketch">
        <div>
          <h3>From squares to columns</h3>
          <p>
            Each square has the same base area. A taller column takes up more
            space.
          </p>
        </div>
        <Terrain
          className="terrainFigure"
          label="Isometric grid of square columns"
          intensity={0.4}
        />
      </aside>
    </section>
  );
}
function Workbook({ physics }: { physics: boolean }) {
  const [i, set] = useState(-1);
  const task = physics
    ? [
        "A cyclist rides 60 m east, then 20 m west. What is the displacement?",
        "80 m east",
        "40 m east",
        "40 m west",
        "Take east as positive. The return leg counts as −20 m. Add 60 and −20 to get 40 m east.",
      ]
    : [
        "A rectangle is 3 cm longer than it is wide. Its area is 40 cm². How wide is it?",
        "4 cm",
        "5 cm",
        "8 cm",
        "Call the width x. Then x(x + 3) = 40. Factor to get (x − 5)(x + 8) = 0. Only 5 is positive.",
      ];
  return (
    <section className="wrap exercise duo">
      <div className="stack">
        <small>OPEN WORKBOOK　/　01</small>
        <h2>{physics ? "Distance or displacement?" : "Find the width."}</h2>
        <p>{task[0]}</p>
      </div>
      <div className="stack">
        <Picks
          label="Practice answer"
          items={task.slice(1, 4)}
          value={i}
          change={set}
        />
        <p aria-live="polite">
          {i < 0 ? (
            "Pick an answer to see the working."
          ) : (
            <>
              <b>{i === 1 ? "Correct. " : "Try this approach. "}</b>
              {task[4]}
            </>
          )}
        </p>
      </div>
    </section>
  );
}

export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      tail={
        props.detail !== undefined &&
        props.detail < 2 && <Workbook physics={props.detail === 1} />
      }
      insert={
        props.detail === 2 ||
        (props.detail === undefined &&
          (!props.section || ["courses", "about"].includes(props.section))) ? (
          <Geometry />
        ) : null
      }
      hero={
        <Scene name="geometryCover" travel={76}>
          <section id="Lesson" className="wrap duo">
            <div className="stack">
              <small>CLASSES 8–11　/　SMALL GROUPS</small>
              <h1>
                Work it
                <br />
                <mark>out.</mark>
              </h1>
              <p>Maths and physics, one worked example at a time.</p>
              <a className="btn" href="#Batches">
                Explore batches ↓
              </a>
              <div className="studyCube" aria-hidden="true">
                <div>
                  {["x²", "∑", "π", "3", "4", "5"].map((symbol, i) => (
                    <b key={i}>{symbol}</b>
                  ))}
                </div>
              </div>
            </div>
            <Quiz />
          </section>
        </Scene>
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

"use client";
import { useState } from "react";
import "@fontsource-variable/space-grotesk";
import "./brand.css";
import { Nav, Pic, Flow, FAQs, Picks, Select, useReady } from "@/studio/ui";
import { day, money, pretty } from "@/studio/math";
const tracks = ["Class 10 boards", "JEE foundation"],
  batches = ["After school", "Morning lab"];
export default function Page() {
  const [answer, solve] = useState(-1),
    [goal, choose] = useState(0),
    [batch, pick] = useState(0),
    [open, set] = useState(false);
  const ready = useReady(),
    date = (n: number) => (ready ? pretty(day(n ? 5 : 3)) : "Upcoming");
  const fees = [6000, 9500],
    times = ["4 pm", "8 am"];
  return (
    <div className="proof">
      <Nav
        id="coaching"
        mark="∴ Proofroom Academy"
        links={["Lesson", "Courses", "Mentors", "FAQ"]}
        action={
          <a className="btn" href="#Courses">
            Demo class
          </a>
        }
      />
      <main id="main">
        <section id="Lesson" className="wrap duo">
          <div className="stack">
            <small>01 / GEOMETRY　 ✎　 TRY A LESSON</small>
            <h1>
              Find the <mark>missing</mark> side.
            </h1>
            <p>
              The short sides of a right triangle measure 3 and 4 units. How
              long is the longest side?
            </p>
            <Picks
              label="Your answer"
              items={["5 units", "7 units", "12 units"]}
              value={answer}
              change={solve}
            />
            <div role="status">
              {answer >= 0 && (
                <p>
                  {answer === 0 ? "Exactly!" : "Try squaring first."} The square
                  on the longest side has area 3² + 4² = 25. Its side is √25 = 5
                  units.
                </p>
              )}
            </div>
            {answer >= 0 && (
              <button className="bare" onClick={() => solve(-1)}>
                Try again ↺
              </button>
            )}
          </div>
          <figure>
            <svg
              viewBox="0 0 360 300"
              role="img"
              aria-label="Right triangle with height 3 and base 4"
            >
              <path
                className="tri"
                d="M40 238V58L280 238Z"
                fill="#ebe5ff"
                stroke="#5026cd"
                strokeWidth="4"
              />
              <path
                d="M40 214H64V238"
                fill="none"
                stroke="#5026cd"
                strokeWidth="3"
              />
              <g fontSize="24" fill="#361a88">
                <text x="13" y="150">
                  3
                </text>
                <text x="154" y="268">
                  4
                </text>
                <text x="182" y="129">
                  {answer >= 0 ? "5" : "?"}
                </text>
              </g>
            </svg>
            <figcaption>Fig. 01 / Pythagoras’ theorem</figcaption>
          </figure>
        </section>
        <section id="Courses" className="wrap stack">
          <h2>Find your batch.</h2>
          <Picks
            label="Learning goal"
            items={tracks}
            value={goal}
            change={choose}
          />
          <p aria-live="polite">
            {goal
              ? "12 weeks · Functions, vectors, kinematics and mechanics"
              : "8 weeks · Algebra, geometry, trigonometry and past papers"}{" "}
            · {money(fees[goal])} including workbooks.
          </p>
          <div className="duo">
            {batches.map((x, n) => (
              <article key={x} className="stack">
                <h3>{x}</h3>
                <p>
                  Starts {date(n)} · {times[n]} – {n ? "9 am" : "5 pm"}
                  <br />
                  {n
                    ? "Two studio sessions each week"
                    : "Three online sessions each week"}
                </p>
                <button
                  className="btn"
                  onClick={() => {
                    pick(n);
                    set(true);
                  }}
                >
                  Try {x.toLowerCase()} ↗
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap stack" id="Mentors">
          <h2>Meet your mentors</h2>
          <div className="duo">
            {["Kabir · Geometry & algebra", "Roshni · Applied physics"].map(
              (x, n) => (
                <figure key={x}>
                  <Pic src={"more" + (n + 2)} alt={x} />
                  <figcaption>{x}</figcaption>
                </figure>
              ),
            )}
          </div>
        </section>
        <section id="FAQ" className="wrap duo">
          <h2>Quick questions</h2>
          <div>
            <FAQs
              items={[
                [
                  "What happens in a demo?",
                  "Join the first 30 minutes for a worked example and a practice round. It’s free.",
                ],
                [
                  "Can I change batches?",
                  "Switch once during the first week if space is available.",
                ],
              ]}
            />
          </div>
        </section>
      </main>
      <footer>∴ Proofroom Academy · Kothrud study rooms, Pune & online</footer>
      {open && (
        <Flow
          title="Demo class"
          reset={() => {
            pick(0);
            choose(0);
          }}
          close={() => set(false)}
          summary={
            tracks[goal] +
            " · " +
            batches[batch] +
            "\n" +
            date(batch) +
            " · " +
            times[batch] +
            " · 30 min · Free\nFull course " +
            money(fees[goal])
          }
          result="No class was booked."
        >
          <Select
            label="Goal"
            options={tracks}
            value={tracks[goal]}
            change={(x) => choose(tracks.indexOf(x))}
          />
          <Select
            label="Batch"
            options={batches}
            value={batches[batch]}
            change={(x) => pick(batches.indexOf(x))}
          />
        </Flow>
      )}
    </div>
  );
}

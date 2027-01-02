"use client";
import { Lockers } from "@lucasmarkes/hairline/react";
import { useState } from "react";
import { Ask } from "@/studio/site";
import { Pic } from "@/studio/ui";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";

import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Rooms() {
  const [i, set] = useState(1);
  return (
    <>
      <div
        id="roomOptions"
        className="availability"
        aria-label="Occupancy"
        role="group"
      >
        {entries.map((x, n) => (
          <button key={n} onClick={() => set(n)} aria-pressed={i === n}>
            <b>{x.name}</b>
            <small aria-hidden="true">{"● ".repeat(n + 1)}</small>
            <span>{x.price}</span>
          </button>
        ))}
      </div>
      <section className="roomtour">
        <Pic key={i} hero src={entries[i].img} alt={entries[i].name} />
        <div className="stack">
          <h2>{entries[i].name}</h2>
          <p>{entries[i].desc}</p>
          <b>Refundable deposit · ₹{["16,000", "12,000", "9,000"][i]}</b>
          <a
            className="lineLink"
            href={"/" + g.id + "/details/" + entries[i].slug}
          >
            All room details ↗
          </a>
          <Ask g={g} item={entries[i].name} />
        </div>
      </section>
      <section className="moveChecklist wrap">
        <div>
          <h2>Move-in checklist</h2>
          <p>
            {
              [
                "Your room has a private wardrobe.",
                "Each resident has a dedicated shelf and wardrobe.",
                "Each bunk comes with an individual locker.",
              ][i]
            }
          </p>
          {[
            "Bring bedding and a towel",
            "Pack a lock for personal items",
            "Confirm your arrival time",
          ].map((task) => (
            <label key={task}>
              <input type="checkbox" />
              {task}
            </label>
          ))}
        </div>
        <Lockers
          className="lockerSketch"
          label="A row of personal lockers"
          theme="light"
        />
      </section>
    </>
  );
}
function HouseTour() {
  const [n, show] = useState(0);
  const stops = [
    [
      "Breakfast",
      "living3",
      "07:00",
      "Grab a seat in the dining room. Breakfast and dinner are part of the monthly rent.",
    ],
    [
      "Study",
      "study0",
      "14:00",
      "Meet a study partner in the common room or take a book back to your own desk.",
    ],
    [
      "Laundry",
      "study1",
      "17:00",
      "Use the shared machines in the utility room. Bring your own detergent and a bag for your wash.",
    ],
  ];
  return (
    <section className="wrap houseTour">
      <h2>A day with your key.</h2>
      <div className="duo">
        <div className="houseStops">
          {stops.map(([name, , time, desc], i) => (
            <div key={name}>
              <button aria-pressed={n === i} onClick={() => show(i)}>
                <b>{time}</b>
                {name} <span>↗</span>
              </button>
              {i === n && <p>{desc}</p>}
            </div>
          ))}
        </div>
        <figure>
          <Pic key={n} src={stops[n][1]} alt={stops[n][0]} />
          <figcaption>
            {stops[n][2]}　/　{stops[n][0]}
          </figcaption>
        </figure>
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
        <Scene name="moveIn" travel={112}>
          <section className="station">
            <div>
              <h1>
                Shared <br />
                Living.
              </h1>
              <p>
                Furnished rooms with a desk of your own, two meals a day and
                weekly cleaning.
              </p>
              <a className="btn" href="#roomOptions">
                Compare rooms ↓
              </a>
            </div>
            <div className="houseDeck">
              {[
                ["living1", "Your own desk"],
                ["living3", "Two meals a day"],
                ["study0", "Shared lounge"],
              ].map(([photo, title], i) => (
                <figure className="roomPoster" key={photo}>
                  <Pic src={photo} alt={title} hero={i === 2} />
                  <figcaption>
                    0{3 - i} / {title}
                  </figcaption>
                </figure>
              ))}
              <b>
                From ₹9,000
                <br />
                per month
              </b>
            </div>
          </section>
        </Scene>
      }
      tool={<Rooms />}
      insert={
        !props.section || ["amenities", "gallery"].includes(props.section) ? (
          <HouseTour />
        ) : null
      }
      where="rooms"
      second={
        <section className="wrap duo">
          <Pic
            src="scene-hostel-pg"
            alt="Breakfast tray with idlis and hot tea"
          />
          <div>
            <h2>Kitchen hours</h2>
            <p>
              07:00 – 09:00　 Breakfast
              <br />
              19:00 – 21:00　 Dinner
              <br />
              Until 22:00　 Resident kitchen
            </p>
          </div>
        </section>
      }
      other="amenities"
    />
  );
}

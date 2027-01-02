"use client";
import Link from "next/link";
import { useState } from "react";

import { Pic, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";

import { Book, type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";

import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Daylight() {
  const [i, set] = useState(0);
  return (
    <section className="lagoon">
      <aside className="islandPrint" aria-hidden="true">
        <figure>
          <Pic src={["stay1", "retreat1", "retreat2"][i]} alt="" />
          <figcaption>
            {
              [
                "A room above the water",
                "Lunch in the shade",
                "Out on the lagoon",
              ][i]
            }
          </figcaption>
        </figure>
        <figure>
          <Pic src={["retreat2", "stay2", "stay3"][i]} alt="" />
          <figcaption>
            {["Take a paddle", "An afternoon pause", "A pool of your own"][i]}
          </figcaption>
        </figure>
      </aside>
      <Pic
        key={i}
        src={["stay0", "retreat0", "retreat3"][i]}
        hero
        sizes="100vw"
        alt={["Lagoon pool", "Dining deck", "Sunset beach"][i]}
      />
      <div>
        <small>
          {
            [
              "07:30　 /　 POOLSIDE",
              "12:30　 /　 THE DECK",
              "18:00　 /　 THE SHORE",
            ][i]
          }
        </small>
        <h1>
          Island <em>Retreat</em>
        </h1>
        <p>
          {
            [
              "Wake by the lagoon. Rooms from ₹4,500 a night.",
              "Coconut curry and sea air on the dining deck.",
              "Follow the lanterns down to sunset tea.",
            ][i]
          }
        </p>
        <a
          href={
            ["#Suites", "/" + g.id + "/dining", "/" + g.id + "/experiences"][i]
          }
          className="btn"
        >
          {["Find your room ↓", "Explore dining", "Island experiences"][i]}
        </a>
      </div>
      <Picks
        label="Time on the island"
        value={i}
        change={set}
        items={["Morning", "Lunch", "Sunset"]}
      />
    </section>
  );
}
function Suites() {
  const [photo, show] = useState(0);
  const [i, set] = useState(0);
  const gallery = [entries[i].img, ...entries[i].photos];
  const captions = [
    entries[i].name,
    "Lagoon pool",
    "Dining deck",
    "Sunset beach",
  ];
  return (
    <section id="Suites" className="wrap duo">
      <div className="stack">
        <h2>Who’s coming?</h2>
        <Picks
          label="Party size"
          items={["Two", "Three", "Four"]}
          value={i}
          change={(n) => {
            set(n);
            show(0);
          }}
        />
        <h3>{entries[i].name}</h3>
        <p>
          {entries[i].desc} {entries[i].price}
        </p>
        <a
          className="lineLink"
          href={"/hotel-resort/details/" + entries[i].slug}
        >
          Inside the room ↗
        </a>
      </div>
      <figure className="stayView">
        <Pic key={i + "-" + photo} src={gallery[photo]} alt={captions[photo]} />
        <figcaption>
          <span aria-live="polite">{captions[photo]}</span>
          {captions.map((name, j) => (
            <button
              key={name}
              aria-label={"View " + name}
              aria-pressed={photo === j}
              onClick={() => show(j)}
            >
              <Pic src={gallery[j]} alt="" sizes="96px" />
            </button>
          ))}
        </figcaption>
      </figure>
    </section>
  );
}
function Dining({ home }: { home: boolean }) {
  const [i, set] = useState(1);
  const meals = [
    [
      "Breakfast",
      "07:00 – 10:30",
      "The veranda",
      "Fruit, warm flatbread and a pot of coffee. Ask for a basket if you plan to take the early paddle.",
      "retreat0",
    ],
    [
      "Lunch",
      "12:00 – 15:00",
      "A leaf at the table",
      "Rice, coconut curry and greens arrive together on a banana leaf. Leave a little room for lime sorbet.",
      "retreat1",
    ],
    [
      "Sundown",
      "17:30 – 19:00",
      "Tea on the sand",
      "Follow the lanterns to the low tables on the beach for ginger tea and crisp banana fritters.",
      "retreat3",
    ],
  ];
  return (
    <section className="shoreMenu wrap">
      <div>
        <small>Dining at the retreat</small>
        <h2>
          From dawn
          <br />
          <i>to sundown.</i>
        </h2>
        <div className="mealChoices">
          {meals.map(([name, time], n) => (
            <button key={name} aria-pressed={i === n} onClick={() => set(n)}>
              {name}
              <span>{time}</span>
            </button>
          ))}
        </div>
        {home && (
          <Link className="lineLink" href="/hotel-resort/dining">
            Dining guide ↗
          </Link>
        )}
      </div>
      <figure aria-live="polite">
        <Pic key={i} src={meals[i][4]} alt={meals[i][2]} />
        <figcaption>
          <h3>{meals[i][2]}</h3>
          <p>{meals[i][3]}</p>
        </figcaption>
      </figure>
    </section>
  );
}
function RoomDirectory({ room }: { room: number }) {
  const [outlook, bed, extra] = [
    ["Palm garden", "One king", "A reading chair and a sheltered veranda"],
    ["Lagoon", "King + daybed", "Separate lounge and a covered balcony"],
    ["Pool deck", "Two bedrooms", "Two bathrooms and a private plunge pool"],
  ][room];
  return (
    <section className="roomDirectory wrap">
      <div>
        <small>YOUR ROOM KEY　/　0{room + 1}</small>
        <h2>{outlook}</h2>
        <p>{extra}.</p>
      </div>
      <dl>
        {[
          ["Sleeps", room + 2 + " guests"],
          ["Sleeping space", bed],
          ["Included", "Breakfast & pool towels"],
          ["Arrival / departure", "2 pm / 11 am"],
          ["Service fee", "₹600 per stay"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function Page(props: Props) {
  return (
    <Book
      {...props}
      g={g}
      hero={
        <Scene name="islandDay" travel={80}>
          <Daylight />
        </Scene>
      }
      tool={<Suites />}
      tail={props.detail !== undefined && <RoomDirectory room={props.detail} />}
      insert={
        props.detail === undefined &&
        (!props.section || props.section === "dining") ? (
          <Dining home={!props.section} />
        ) : null
      }
      where="rooms"
      second={
        <section className="wrap duo">
          <div>
            <h2>From shore to shore</h2>
            <p>
              07:30 · Guided paddle
              <br />
              16:00 · Palm walk
              <br />
              18:00 · Sunset tea
            </p>
          </div>
          <Model subject="retreat">
            <Pic src="retreat2" alt="Lagoon kayaks" />
          </Model>
        </section>
      }
      other="experiences"
    />
  );
}

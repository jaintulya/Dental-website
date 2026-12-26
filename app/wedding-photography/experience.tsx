"use client";
import { useState } from "react";
import { Album, Notes, Questions, Feature, Shell, Ask } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";

import { type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./brand.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
function Reel() {
  const [n, set] = useState(0);
  return (
    <section className="wrap stack">
      <small>STORYBOARDS　 /　 FILM CONCEPTS IN STILLS</small>
      <h2>In sequence</h2>
      <Picks
        items={["Dusk", "Yellow", "Coast"]}
        label="Film treatment"
        value={n}
        change={set}
      />
      <p>
        {
          [
            "From a quiet dressing room to the first burst of music on the dance floor.",
            "Fast cuts between hands, petals and laughter, then a lingering portrait.",
            "Wide landscapes give way to close portraits as the sun disappears.",
          ][n]
        }
      </p>
      <Album
        photos={entries[n].photos.map((s, i) => [
          s,
          ["Opening frame", "Cutaway", "Closing frame"][i],
        ])}
      />
    </section>
  );
}

const root = "/wedding-photography";
const captions = [
  ["Before the ceremony", "The veil", "A promise", "Lights on the dance floor"],
  [
    "A yellow morning",
    "A little patience",
    "Petals in the air",
    "The last bowl",
  ],
  ["At the water’s edge", "The rings", "A run at sunset", "The last light"],
];
function Cover() {
  const [n, turn] = useState(0);
  return (
    <section className="sky" data-slide={n}>
      <Pic
        key={n}
        hero
        sizes="(max-width: 480px) 480px, 100vw"
        src={["veil", "sun2", "two2"][n]}
        alt={
          [
            "A red veil catches the breeze over the courtyard",
            "A shower of petals",
            "Together by the shore",
          ][n]
        }
      />
      <div className="skytype">
        <small>WEDDING PHOTOGRAPHY　✳　CINEMA</small>
        <h1 key={n}>{["Ever after.", "In bloom.", "Low tide."][n]}</h1>
      </div>
      <div className="skyfoot">
        <a href={root + "/stories/" + entries[n].slug}>
          <small>0{n + 1} / 03</small>　{entries[n].name} ↗
        </a>
        <div>
          <button onClick={() => turn((n + 2) % 3)} aria-label="Previous story">
            ←
          </button>
          <button onClick={() => turn((n + 1) % 3)} aria-label="Next story">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
function Spread({ story }: { story: number }) {
  const [page, set] = useState(0),
    item = entries[story],
    photos = [item.img, ...item.photos];
  return (
    <section className="spread wrap">
      <div className="binding" key={page}>
        {photos.slice(page * 2, page * 2 + 2).map((src, i) => (
          <figure key={src}>
            <Pic src={src} alt={captions[story][page * 2 + i]} />
            <figcaption>
              0{page * 2 + i + 1}　/　{captions[story][page * 2 + i]}
            </figcaption>
          </figure>
        ))}
      </div>
      <button className="outline" onClick={() => set(1 - page)}>
        {page ? "← Previous spread" : "Turn the page →"}
      </button>
    </section>
  );
}
function Archive() {
  return (
    <section className="archive wrap">
      <h2>Wedding stories</h2>
      {entries.map((item, i) => (
        <a key={item.slug} href={root + "/stories/" + item.slug}>
          <Pic src={item.img} alt={item.name} />
          <div>
            <small>
              0{i + 1}　/　{item.price}
            </small>
            <h3>{item.name} ↗</h3>
            <p>{item.desc}</p>
          </div>
        </a>
      ))}
    </section>
  );
}
function Passage() {
  return (
    <section className="passage">
      <div>
        <Pic src="vow0" alt="Placing the veil" />
        <Pic src="vow2" alt="Joined hands" />
        <Pic src="vow3" alt="Dancing after dark" />
        <h2>
          From the first pin
          <br />
          to the last dance.
        </h2>
      </div>
    </section>
  );
}
const offerings = [
  [
    "Documentary stills",
    "Two perspectives, one close to the couple and one following the family. A colour edit and a private gallery are included.",
  ],
  [
    "Portraits",
    "A short walk before sunset. We choose the light and offer prompts so you can keep moving.",
  ],
  [
    "Cinematography",
    "Vows and toasts recorded on location, edited into a short film with the people you want to hear from.",
  ],
];
export default function Page({ section = "", detail = -1 }: Props) {
  const item = entries[detail];
  const services = <Notes title="Behind the camera" rows={offerings} />;
  const prices = (
    <>
      <Notes title="Choose your coverage" rows={g.plans} />
      <div className="wrap delivery">
        <h2>After the day</h2>
        <p>Week 1　 /　 Preview photographs</p>
        <p>Weeks 4–6　 /　 Edited gallery and full-resolution downloads</p>
        <p>Weeks 8–10　 /　 Highlight film with combined coverage</p>
      </div>
    </>
  );
  const portrait = (
    <Feature
      title="Two points of view."
      image="vows0"
      copy="While one of us waits for the pair at the end of the aisle, the other watches the front row. The glance between parents belongs in the album too."
      href={root + "/services"}
      label="How we work"
    />
  );
  return (
    <Shell g={g} section={section} detail={!!item}>
      {item ? (
        <>
          <section className="wrap stack">
            <small>{item.price}</small>
            <h1>{item.name}</h1>
            <p className="lead">{item.extra}</p>
          </section>
          <Spread story={detail} />
          <section className="wrap stack">
            <h2>Open the photographs</h2>
            <Album
              photos={[item.img, ...item.photos].map((key, i) => [
                key,
                captions[detail][i],
              ])}
            />
            <Ask g={g} item={item.price} label="Ask about this coverage" />
          </section>
          <Archive />
        </>
      ) : !section ? (
        <>
          <Cover />
          <Passage />
          <Archive />
          <Reel />
          {portrait}
          {prices}
          <Questions g={g} />
        </>
      ) : section === "portfolio" ? (
        <section className="wrap stack">
          <h2>The photographs</h2>
          <Album photos={g.album} filter />
        </section>
      ) : section === "stories" ? (
        <>
          <Archive />
          <Spread story={0} />
        </>
      ) : section === "films" ? (
        <>
          <Reel />
          {services}
        </>
      ) : section === "packages" ? (
        <>
          {prices}
          <Questions g={g} />
        </>
      ) : section === "services" ? (
        <>
          {services}
          {prices}
          <Reel />
        </>
      ) : section === "about" ? (
        <>
          {portrait}
          <Passage />
          <Notes
            title="Working together"
            rows={[
              [
                "Before",
                "Tell us which rituals matter and who might prefer to stay out of frame. We build a running order around them.",
              ],
              [
                "On the day",
                "We keep formal groups together for one short session. The rest of the time we follow the room.",
              ],
              [
                "After",
                "Choose your print favourites from a private gallery. We send page proofs before the album goes to press.",
              ],
            ]}
          />
        </>
      ) : null}
    </Shell>
  );
}

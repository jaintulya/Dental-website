"use client";
import { useState } from "react";
import { Ask, Shell, Album, Questions } from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";

import { type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource/anton";
import { Runway, Services } from "./runway";
import "./brand.css";
import "./editorial.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g = {
  ...config,
  mark: (
    <span>
      ÉLAN<small>Salon</small>
    </span>
  ),
  items: entries,
  pages,
} as unknown as Edition;
function Chair() {
  const [i, set] = useState(0),
    [gloss, toggle] = useState(false);
  return (
    <Scene name="salonMirror" travel={78}>
      <section className="wrap duo chair">
        <div className="stack">
          <small>01　/　Signature cuts</small>
          <h2>
            In the chair<span>.</span>
          </h2>
          <Picks
            label="Shape"
            items={["Sharp", "Soft", "Curly"]}
            value={i}
            change={set}
          />
          <p>{entries[i].desc}</p>
          <label>
            <input
              type="checkbox"
              checked={gloss}
              onChange={() => toggle(!gloss)}
            />{" "}
            Add a gloss finish
          </label>
          <strong aria-live="polite">
            {45 + 15 * i + (gloss ? 15 : 0)} minutes · ₹
            {[1400, 1700, 2100][i] + (gloss ? 500 : 0)}
          </strong>
          <div className="cutLinks">
            {entries.map((entry) => (
              <a key={entry.slug} href={"/salon/details/" + entry.slug}>
                {entry.name} ↗
              </a>
            ))}
          </div>
          <Ask g={g} item={entries[i].name + (gloss ? " with gloss" : "")} />
        </div>
        <div className="mirrorWings">
          {[-1, 1].map((step) => {
            const next = (i + step + entries.length) % entries.length;
            return (
              <button
                type="button"
                aria-label={"Try " + entries[next].name}
                key={step}
                onClick={() => set(next)}
              >
                <Pic src={entries[next].img} alt="" />
                <span aria-hidden="true">{step === 1 ? "→" : "←"}</span>
              </button>
            );
          })}
          <figure key={i}>
            <Pic src={entries[i].img} alt={entries[i].name} />
            <figcaption>
              0{i + 1} / {entries[i].name}
            </figcaption>
          </figure>
        </div>
      </section>
    </Scene>
  );
}

const edits: Record<string, string[]> = {
  services: [
    "The service",
    "menu.",
    "cp-layers",
    "style0",
    "#services",
    "Browse services",
  ],
  lookbook: [
    "The cut",
    "edit.",
    "cp-bangs",
    "style0",
    "#looks",
    "Open lookbook",
  ],
  team: [
    "Meet your",
    "stylists.",
    "style3",
    "studio1",
    "#specialists",
    "Find your stylist",
  ],
  about: [
    "Inside",
    "Élan.",
    "cp-studio",
    "style1",
    "#studio",
    "Visit the studio",
  ],
  pricing: ["Time &", "pricing.", "cp-bob", "style2", "#prices", "See prices"],
  contact: [
    "Take a",
    "seat.",
    "cp-layers",
    "cp-studio",
    "#message",
    "Prepare enquiry",
  ],
};
function Front({ section, detail }: { section: string; detail: number }) {
  const item = entries[detail];
  const [a, b, photo, inset, link, cta] = item
    ? [
        item.name.split(" ")[0],
        item.name.split(" ")[1] + ".",
        item.img,
        ["studio1", "style1", "style3"][detail],
        "#cut",
        "Cut & care",
      ]
    : edits[section];
  return (
    <section
      className={"editCover " + (item ? "cutCover cut" + detail : section)}
    >
      <div className="editCopy">
        <a href={item ? "/salon/services" : "/salon"}>
          ← {item ? "Signature cuts" : "Élan Salon"}
        </a>
        <small>{item ? item.price : "Élan　/　" + g.pages[section][0]}</small>
        <h1>
          {a} <em>{b}</em>
        </h1>
        <p>
          {item
            ? item.desc
            : section === "contact"
              ? "Tell us which style caught your eye. Prepare a sample appointment message below."
              : g.pages[section][1]}
        </p>
        <a href={link} className="btn">
          {cta} ↓
        </a>
      </div>
      <div className="editArt">
        <Pic
          hero
          src={photo}
          alt={item ? item.name : g.pages[section][0]}
          sizes="(max-width:700px) 100vw,60vw"
        />
        <figure>
          <Pic src={inset} sizes="20vw" />
          <figcaption>
            ÉLAN　✳　0
            {item ? detail + 1 : Object.keys(edits).indexOf(section) + 1}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
function PriceList() {
  const [category, set] = useState(0);
  const groups = ["All", "Cut & styling", "Colour & care", "Beauty", "Bridal"];
  return (
    <section className="priceSpread" id="prices">
      <div>
        <small>Élan　/　Salon menu</small>
        <h2>
          Service
          <br />
          prices<span>.</span>
        </h2>
        <p>{g.stories.pricing}</p>
        <Picks
          label="Service category"
          value={category}
          change={set}
          items={groups}
        />
      </div>
      <div aria-live="polite" className="serviceLines">
        {g.plans.map(([name, info, price], i) => {
          const group = i < 4 ? 1 : i < 6 ? 2 : i < 10 ? 3 : 4;
          if (category && category !== group) return null;
          return (
            <div key={name}>
              <div>
                <h3>{name}</h3>
                <p>{info}</p>
              </div>
              <strong>{price}</strong>
              <Ask g={g} item={name} label={"Ask about " + name} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Lookbook({ full = false }: { full?: boolean }) {
  return (
    <section className="cutEdit" id="looks">
      <div className="editHeading">
        <div>
          <small>Portrait series　/　01 — 06</small>
          <h2>
            Lookbook<span>.</span>
          </h2>
        </div>
        <p>{g.stories.lookbook}</p>
      </div>
      <Album photos={g.album.slice(0, full ? 6 : 3)} />
      {!full && (
        // eslint-disable-next-line @next/next/no-html-link-for-pages -- Static routes each load their own CSP.
        <a className="lineLink" href="/salon/lookbook">
          See every look ↗
        </a>
      )}
    </section>
  );
}
function Stylists({ team }: { team: boolean }) {
  const [selected, select] = useState(0);
  const roles = [
    [
      "Cut & finish",
      team ? "studio1" : "style3",
      "Your stylist checks your natural part and hairline before setting the perimeter. Bring a photo of a length you loved.",
    ],
    [
      "Colour & gloss",
      "style1",
      "Our colourist looks at previous colour, regrowth and the light you spend most time in before choosing a tone.",
    ],
    [
      "Curl shaping",
      "style2",
      "Your curl specialist works section by section on dry hair and shows you how to refresh the shape between washes.",
    ],
  ];
  return (
    <section className="studioSpread" id="specialists">
      <Pic key={selected} src={roles[selected][1]} alt={roles[selected][0]} />
      <div>
        <small>In the studio / 0{selected + 1}</small>
        <h2>
          Find your
          <br />
          stylist<span>.</span>
        </h2>
        {roles.map(([role, , copy], i) => (
          <div key={role}>
            <button onClick={() => select(i)} aria-expanded={selected === i}>
              0{i + 1}　{role}
              <span>{selected === i ? "−" : "+"}</span>
            </button>
            {selected === i && <p>{copy}</p>}
          </div>
        ))}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Static routes each load their own CSP. */}
        <a href="/salon/contact" className="btn">
          Ask a stylist ↗
        </a>
      </div>
    </section>
  );
}
function Studio({ inside = false }: { inside?: boolean }) {
  return (
    <section id="studio" className="studioSpread mirror">
      <Pic
        src={inside ? "studio1" : "cp-studio"}
        alt={
          inside
            ? "Fine-tuning a bob"
            : "The Élan styling chairs and arched mirrors"
        }
      />
      <div>
        <small>From consultation to finish</small>
        <h2>
          Before
          <br />
          the cut<span>.</span>
        </h2>
        <p>{g.stories.about}</p>
        <p>
          We check how the front pieces fall when you tie your hair back, agree
          the length in the mirror and finish with a styling lesson using tools
          you have at home.
        </p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Static routes each load their own CSP. */}
        <a className="lineLink" href="/salon/team">
          Meet the stylists ↗
        </a>
      </div>
    </section>
  );
}
function CutDetail({ index }: { index: number }) {
  const item = entries[index],
    next = entries[(index + 1) % entries.length];
  return (
    <>
      <section className="cutAdvice" id="cut">
        <div>
          <small>{item.price}</small>
          <h2>
            Cut & care<span>.</span>
          </h2>
          <p>{item.extra}</p>
          <Ask g={g} item={item.name} />
        </div>
        <div>
          <small>Stylist’s note</small>
          <p>
            {
              [
                "For a smooth edge, direct the dryer down the lengths with a flat brush.",
                "Lift the crown with a round brush. Let the ends cool before brushing through.",
                "Work a little curl cream through damp ends. Cup the curls gently while they dry.",
              ][index]
            }
          </p>
        </div>
      </section>
      <Mirror cut={index} />
      <section className="cutEdit paired">
        <Album
          photos={item.photos.map((src) => [
            src,
            g.album.find((entry) => entry[0] === src)![1],
          ])}
        />
        <a className="nextStudy" href={"/salon/details/" + next.slug}>
          <small>Next style</small>
          {next.name} ↗
        </a>
      </section>
    </>
  );
}
function Mirror({ cut }: { cut: number }) {
  const [side, set] = useState(0);
  const advice = [
    [
      "A smooth line",
      "Part damp hair down the middle and comb the ends straight. Tuck one side behind the ear for a clean outline.",
      "A soft bend",
      "Switch to a deep side part. Wind the front sections loosely around large rollers, then release and finger-comb.",
    ],
    [
      "Easy movement",
      "Twist the lengths into two loose sections while damp. Unwind once dry and rake the layers apart.",
      "A full crown",
      "Set the top layer on large rollers, away from your face. Release, flip the part and shake out the roots.",
    ],
    [
      "Soft definition",
      "Smooth leave-in conditioner over very wet lengths. Scrunch upwards with a cotton tee and let each curl settle.",
      "A lifted silhouette",
      "Mist the outer curls with water and wind loose strands around one finger. Once dry, lift just at the roots with a wide pick.",
    ],
  ][cut];
  return (
    <section className="mirrorEdit wrap duo">
      <div className="stack">
        <small>One cut / two finishes</small>
        <h2>In the mirror.</h2>
        <Picks
          label="Finish"
          items={["Everyday", "Evening"]}
          value={side}
          change={set}
        />
      </div>
      <div aria-live="polite">
        <div key={side}>
          <h3>{advice[side * 2]}</h3>
          <p>{advice[side * 2 + 1]}</p>
        </div>
      </div>
    </section>
  );
}

export default function Page({ section = "", detail = -1 }: Props) {
  const home = !section && detail < 0;
  return (
    <Shell
      g={g}
      section={section}
      detail={detail >= 0}
      opening={
        home ? (
          <Runway g={g} />
        ) : (
          <>
            <Front section={section} detail={detail} />
            {section === "contact" && <div id="message" />}
          </>
        )
      }
    >
      {section === "services" && <Services g={g} />}
      {(home || section === "services" || section === "lookbook") && <Chair />}
      {(home || section === "lookbook") && <Lookbook full={!home} />}
      {(home || section === "about") && <Studio inside={!home} />}
      {(section === "team" || section === "about") && (
        <Stylists team={section === "team"} />
      )}
      {section === "team" && (
        <section className="cutEdit">
          <Album photos={g.album.slice(6)} />
        </section>
      )}
      {(home || section === "services" || section === "pricing") && (
        <PriceList />
      )}
      {section === "pricing" && <Chair />}
      {detail >= 0 && <CutDetail index={detail} />}
      <Questions g={g} />
    </Shell>
  );
}

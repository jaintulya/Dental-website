"use client";
/* eslint-disable @next/next/no-img-element -- browser previews are generated locally */
import { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  List,
  Layers,
} from "lucide-react";
import { contact, sites, slugs, type Site } from "@/studio/registry";
import { Enquire, Pic } from "@/studio/ui";
import "@fontsource-variable/fraunces/wght-italic.css";
import "./portfolio.css";
const covers = [
  ["hotel-resort", "stay0", "Island"],
  ["salon", "cp-layers", "Élan Salon"],
  ["gym", "cp-lift", "Strength Club"],
  ["restaurant", "supper0", "Supper"],
  ["interior-design", "room0", "Interiors"],
  ["wedding-photography", "vows0", "Wedding Stories"],
] as const;
function remember(id: Site, list: boolean, card: number) {
  try {
    sessionStorage.setItem(
      "catalogue",
      JSON.stringify([id, scrollY, list, card]),
    );
  } catch {}
}
const benefits = [
  [
    "Identity & design",
    "A site that feels like your business.",
    "Custom typography, colour and art direction give your brand a consistent identity. I design the navigation around what your customers need, whether they’re choosing a treatment or comparing homes.",
    "salon",
  ],
  [
    "Pages & devices",
    "Every page, every screen.",
    "I build the complete multipage site and adapt its layouts for phones, tablets and laptops. Galleries, scroll effects and interactive controls help people explore at their own pace.",
    "real-estate",
  ],
  [
    "Search & speed",
    "A faster first visit.",
    "Search-friendly page titles, descriptions and sharing previews give each page a clear purpose. I optimise imagery, fonts and loading order to keep the site light.",
    "restaurant",
  ],
  [
    "Contact & social",
    "Make the next step easy.",
    "A clear contact path connects visitors to your WhatsApp, email and social profiles. A prefilled message can include the service or property that interested them.",
    "wedding-photography",
  ],
  [
    "Testing & launch",
    "Ready for opening day.",
    "I check keyboard access, contrast, responsive layouts and security headers, then help connect your domain, deploy the website and verify the live pages.",
    "dentist",
  ],
];
function Included() {
  const [index, set] = useState(0),
    [, heading, body, id] = benefits[index];
  return (
    <section className="included wrap" id="included">
      <small>FROM BRIEF TO LAUNCH</small>
      <h2>
        What every website
        <br />
        project <em>includes.</em>
      </h2>
      <noscript>
        {benefits.map(([topic, , body]) => (
          <p key={topic}>
            {topic} — {body}
          </p>
        ))}
      </noscript>
      <div className="serviceBook">
        <div>
          {benefits.map(([topic], i) => (
            <button
              key={topic}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              <small>0{i + 1}</small>
              {topic}
              <ArrowUpRight />
            </button>
          ))}
        </div>
        <article key={id} aria-live="polite">
          <div className="devicePair">
            <img
              loading="lazy"
              width="880"
              height="550"
              alt=""
              src={"/preview/" + id + ".webp"}
              style={{ height: "auto" }}
            />
            <img alt="" src={"/preview/" + id + "-phone.webp"} />
          </div>
          <h3>{heading}</h3>
          <p>{body}</p>
        </article>
      </div>
      <p>
        Need to update listings or publish new menus yourself? I can add a
        content management system to suit your team’s workflow.
      </p>
    </section>
  );
}
const shelves: Record<string, readonly Site[]> = {
  "All industries": slugs,
  "Care & fitness": ["dentist", "gym", "salon", "spa"],
  "Food & stays": ["restaurant", "hotel-resort", "hostel-pg"],
  "Homes & interiors": ["real-estate", "interior-design"],
  Celebrations: ["wedding-photography", "event-planner"],
  "Learning & auto": ["coaching", "car-detailing"],
};
export default function Portfolio() {
  const [shelf, chooseShelf] = useState("All industries");
  const [card, turn] = useState(1),
    [list, view] = useState(false),
    [last, select] = useState("");
  useEffect(() => {
    try {
      const [id, y, compact, cover] = JSON.parse(
        sessionStorage.getItem("catalogue") || "[]",
      );
      if (slugs.includes(id)) {
        requestAnimationFrame(() => {
          select(id);
          const navigation = performance.getEntriesByType("navigation")[0] as
            PerformanceNavigationTiming | undefined;
          const returning = navigation?.type === "back_forward";
          if (returning || location.hash === "#collection") {
            view(compact === true);
            if (Number.isInteger(cover) && cover >= 0 && cover < covers.length)
              turn(cover);
            requestAnimationFrame(() => {
              if (returning && Number.isFinite(y)) scrollTo(0, y);
              else
                document
                  .getElementById("work-" + id)
                  ?.scrollIntoView({ block: "center" });
            });
          }
        });
      }
    } catch {}
  }, []);
  return (
    <div className="folio">
      <header>
        <a className="wordmark" href="#main">
          <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
            <rect width="48" height="48" rx="10" />
            <path
              fill="#161616"
              d="M5 10h23v7h-8v21h-7V17H5zm28 0h8v19q0 10-12 10h-5v-7h5q4 0 4-4z"
            />
          </svg>
          <span>
            {contact.name}
            <small>Full Stack Developer</small>
          </span>
        </a>
        <a href="#collection">
          <LayoutGrid size={17} />
          All 13 websites
        </a>
        <a className="about" href="#process">
          My process
        </a>
        <Enquire label="Discuss a website" />
      </header>
      <main id="main">
        <section className="intro">
          <div className="promise">
            <small>
              <span /> TULYA JAIN　 /　 FULL STACK DEVELOPER
            </small>
            <h1>
              Websites with
              <br />
              <em>character.</em>
            </h1>
            <p>
              I design and build fast, multipage websites for businesses.
              Explore 13 interactive examples, from a dental studio to a wedding
              photographer.
            </p>
            <a className="btn" href="#collection">
              Find your industry <ArrowDown size={19} />
            </a>
          </div>
          <div className="exhibit">
            <div className="fan" key={card}>
              {[-1, 1, 0].map((offset) => {
                const [id, photo, name] =
                  covers[(card + offset + covers.length) % covers.length];
                return (
                  <a
                    key={id}
                    aria-label={"Open " + sites[id][1]}
                    href={"/" + id}
                    onClick={() => remember(id, list, card)}
                    className={"cover pos" + (offset + 1) + " " + id}
                  >
                    <Pic
                      hero
                      src={photo}
                      sizes="(max-width:700px) 42vw, 22vw"
                    />
                    <b>{name}</b>
                    <span>
                      {sites[id][0]} <ArrowUpRight size={17} />
                    </span>
                  </a>
                );
              })}
            </div>
            <div className="slider row">
              <button
                aria-label="Previous cover"
                onClick={() => turn((card + covers.length - 1) % covers.length)}
              >
                <ArrowLeft size={18} />
              </button>
              <span aria-live="polite">{sites[covers[card][0]][1]}</span>
              <button
                aria-label="Next cover"
                onClick={() => turn((card + 1) % covers.length)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
        <section id="collection">
          <div className="browse">
            <h2>
              Explore the work <sup>13</sup>
            </h2>
            <div>
              <button
                aria-pressed={!list}
                aria-label="Grid view"
                onClick={() => view(false)}
              >
                <LayoutGrid size={18} />
              </button>
              <button
                aria-pressed={list}
                aria-label="List view"
                onClick={() => view(true)}
              >
                <List size={20} />
              </button>
            </div>
          </div>
          <p className="caption">
            These 13 fictional businesses are portfolio demonstrations by Tulya
            Jain. All business details are illustrative. Explore my design and
            frontend development work.
          </p>
          <div className="shelves" role="group" aria-label="Browse by industry">
            {Object.keys(shelves).map((k) => (
              <button
                key={k}
                aria-pressed={shelf === k}
                onClick={() => chooseShelf(k)}
              >
                {k}
              </button>
            ))}
          </div>
          <div key={shelf} className={list ? "works compact" : "works"}>
            {shelves[shelf].map((id, i) => {
              const [category, name, feature] = sites[id];
              return (
                <a
                  href={"/" + id}
                  key={id}
                  id={"work-" + id}
                  onClick={() => remember(id, list, card)}
                  data-last={last === id}
                >
                  <div className="frame">
                    <img
                      src={"/preview/" + id + ".webp"}
                      alt={name + " homepage"}
                      width={880}
                      height={550}
                      loading={i < 3 ? "eager" : "lazy"}
                    />
                  </div>
                  <div>
                    <small>
                      {("0" + (i + 1)).slice(-2)} / {name}
                    </small>
                    <h3>
                      {category} <ArrowUpRight />
                    </h3>
                    <p>{feature}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
        <Included />
        <section id="process" className="duo wrap">
          <div className="stack">
            <small>ABOUT / TULYA JAIN</small>
            <h2>
              From first sketch
              <br />
              to <em>final site.</em>
            </h2>
            <p>
              I’m Tulya, a Full Stack Developer. I work on both the design and
              the code, so the person you talk to about your business is also
              the person building your website.
            </p>
          </div>
          <div className="stack">
            <h3>01　Plan the pages</h3>
            <p>
              Tell me what people ask before they call you. We’ll decide which
              pages your visitors need and agree on scope and pricing.
            </p>
            <h3>02　Design around your work</h3>
            <p>
              I’ll pair your colours, photography and words with a layout that
              works on a phone. Choose a gallery, a service menu or a catalogue.
            </p>
            <h3>03　Build and launch</h3>
            <p>
              I’ll build responsive pages, connect your enquiry links, add
              search and sharing details, and test the site before handover.
            </p>
          </div>
        </section>
        <section className="talk wrap">
          <small>CONTACT / WEBSITE DEVELOPMENT</small>
          <h2>
            What do you <em>have in mind?</em>
          </h2>
          <Enquire label="Discuss a website on WhatsApp" />
        </section>
      </main>
      <footer className="row">
        <Layers /> {contact.name} · Full Stack Developer
        <a href="#collection">All 13 websites ↑</a>
      </footer>
    </div>
  );
}

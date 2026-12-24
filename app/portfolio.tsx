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
  ["hotel-resort", "stay0", "Tidefold"],
  ["salon", "style0", "Cut Paper"],
  ["gym", "sport0", "REP DISTRICT"],
  ["restaurant", "food0", "Tamarind"],
  ["interior-design", "room0", "Plane & Grain"],
] as const;
function remember(id: Site, list: boolean, card: number) {
  try {
    sessionStorage.setItem(
      "catalogue",
      JSON.stringify([id, scrollY, list, card]),
    );
  } catch {}
}
export default function Portfolio() {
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
          <svg aria-hidden width="40" height="40" viewBox="0 0 40 40">
            {Array.from({ length: 12 }, (_, i) => (
              <rect
                key={i}
                x="17"
                y="0"
                width="6"
                height="20"
                transform={"rotate(" + i * 30 + " 20 20)"}
              />
            ))}
          </svg>
          {contact.name}
        </a>
        <a href="#collection">
          <LayoutGrid size={17} />
          All 12 demos
        </a>
        <a className="about" href="#process">
          How it works
        </a>
        <Enquire label="Discuss a website" />
      </header>
      <main id="main">
        <section className="intro">
          <div className="promise">
            <small>
              <span /> INDEPENDENT WEB STUDIO
            </small>
            <h1>
              Websites for
              <br />
              every <em>business.</em>
            </h1>
            <p>
              Explore 12 interactive website demos. See what your customers
              could do online, from booking a visit to comparing homes.
            </p>
            <a className="btn" href="#collection">
              Find your industry <ArrowDown size={19} />
            </a>
          </div>
          <div className="exhibit">
            <div className="fan">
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
                onClick={() => turn((card + 4) % 5)}
              >
                <ArrowLeft size={18} />
              </button>
              <span aria-live="polite">{sites[covers[card][0]][1]}</span>
              <button
                aria-label="Next cover"
                onClick={() => turn((card + 1) % 5)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
        <section id="collection">
          <div className="browse">
            <h2>
              Browse by industry <sup>12</sup>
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
          <div className={list ? "works compact" : "works"}>
            {slugs.map((id, i) => {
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
        <section id="process" className="duo wrap">
          <h2>
            Start with <em>your</em>
            <br />
            customer.
          </h2>
          <div className="stack">
            <p>
              These are fictional businesses. Choose a demo and tell me what
              people should be able to do on your site. We’ll agree on scope and
              pricing, then tailor the design, words, photography and tools to
              your business.
            </p>
            <Enquire label="Discuss a website" />
          </div>
        </section>
      </main>
      <footer className="row">
        <Layers /> {contact.name}
        <a href="#collection">All 12 demos ↑</a>
      </footer>
    </div>
  );
}

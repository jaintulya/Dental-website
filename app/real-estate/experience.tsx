"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- Static export uses document links for dynamic segments. */
import { useRef, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
import {
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  BedDouble,
  Maximize2,
  Eye,
  Building2,
  Scale,
  Check,
} from "lucide-react";
import {
  Album,
  Ask,
  Questions,
  Shell,
  type Guide,
  type Props,
} from "@/studio/site";
import { Pic, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";
import { Scene } from "@/studio/scroll-study";
import { FloorStudy } from "./floor-study";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/fraunces/standard.css";
import "@fontsource-variable/fraunces/standard-italic.css";
import "./brand.css";
import "./direction.css";

const g: Guide = { ...config, pages };
const root = "/real-estate";
const url = (i: number) => root + "/properties/" + entries[i].slug;
const area = (i: number) => entries[i].neighbourhood.split(" · ")[0];
const amenity = (i: number) => entries[i].neighbourhood.split(" · ")[1];

function View({
  i,
  inside = false,
  cover = false,
  eager = false,
}: {
  i: number;
  inside?: boolean;
  cover?: boolean;
  eager?: boolean;
}) {
  const property = entries[i],
    src = property.photos[+inside];
  const alt = property.name + (inside ? " interior" : " exterior");
  if (i !== 0)
    return (
      <Pic
        src={src}
        alt={alt}
        hero={eager}
        sizes={
          cover || eager
            ? "(max-width:700px) 800px, 100vw"
            : "(max-width:700px) 100vw, 52vw"
        }
      />
    );
  const base = "/art/" + src;
  return (
    <picture>
      {cover && !inside && (
        <source media="(max-aspect-ratio: 9/10)" srcSet="/art/pi-mobile.webp" />
      )}
      <img
        className="pic"
        src={base + ".webp"}
        alt={alt}
        width="1672"
        height="941"
        sizes={
          cover || eager
            ? "(max-width:950px) 1100px, 100vw"
            : "(max-width:700px) 100vw, 55vw"
        }
        srcSet={
          base +
          "-sm.webp 400w, " +
          base +
          "-md.webp 900w, " +
          base +
          ".webp 1672w"
        }
        fetchPriority={eager ? "high" : "auto"}
        loading={eager ? "eager" : "lazy"}
      />
    </picture>
  );
}

function Showcase() {
  const [house, setHouse] = useState(0),
    [turned, setTurned] = useState(false),
    [manual, setManual] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const property = entries[house],
    inside = turned !== manual;
  const intro = !house && !inside;
  const [first, last] = property.name.split(" ");
  function change(d: number) {
    setHouse((house + d + entries.length) % entries.length);
  }
  return (
    <Scene name="piVolume" travel={88} onHalf={setTurned}>
      <section
        className="piTour"
        data-intro={intro}
        data-inside={inside}
        data-first={house === 0}
        data-flip={manual}
        aria-label="Explore residences"
        aria-roledescription="carousel"
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x,
            dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > 1.65 * Math.abs(dy))
            change(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div className="piScene">
          <div className="piLens" key={house}>
            <div className="piInterior" aria-hidden={!inside}>
              <View i={house} inside cover />
            </div>
            <div className="spotHome" aria-hidden={inside}>
              <View i={house} cover eager />
            </div>
          </div>
          <div className="piSlogan">
            <h1 key={intro ? "cover" : house}>
              {intro ? "A place of" : first}
              <br />
              <em>{intro ? "your own." : last}</em>
            </h1>
            <p>
              {intro ? (
                <>
                  Explore one- to three-bedroom homes,
                  <br /> from ₹48 lakh.
                </>
              ) : (
                property.extra
              )}
            </p>
            <a className="btn" href={intro ? "#Homes" : url(house)}>
              {intro ? (
                <>
                  Find a home
                  <ArrowDown size={19} />
                </>
              ) : (
                <>
                  View home
                  <ArrowUpRight size={19} />
                </>
              )}
            </a>
          </div>
          <div className="indexControls">
            <button aria-pressed={inside} onClick={() => setManual(!manual)}>
              {inside ? <Building2 size={19} /> : <Eye size={19} />}{" "}
              {inside ? "View outside" : "Look inside"}
            </button>
          </div>
        </div>
        <div className="piRail">
          <div className="piPager">
            <button aria-label="Previous residence" onClick={() => change(-1)}>
              <ArrowLeft />
            </button>
            <span>
              0{house + 1} <i>/</i> 0{entries.length}
            </span>
            <button aria-label="Next residence" onClick={() => change(1)}>
              <ArrowRight />
            </button>
          </div>
          <a className="piIdentity" href={url(house)} aria-live="polite">
            <strong>{property.name}</strong>
            <span>{area(house)}</span>
          </a>
          <span className="piMetric">
            <BedDouble />
            {property.beds} bed{property.beds > 1 ? "s" : ""}
          </span>
          <span className="piMetric">
            <Maximize2 />
            {property.areaSqFt} sq ft
          </span>
          <a
            className="piPrice"
            href={url(house)}
            aria-label={"View " + property.name + " at " + property.price}
          >
            {property.price} <ArrowUpRight />
          </a>
        </div>
      </section>
    </Scene>
  );
}
function Finder({ listing = false }: { listing?: boolean }) {
  const [bed, set] = useState(0),
    [limit, max] = useState(0),
    [pair, choose] = useState<number[]>([]);
  function compare(index: number) {
    const next = pair.includes(index)
      ? pair.filter((n) => n !== index)
      : [...pair, index];
    choose(next);
    if (next.length === 2)
      requestAnimationFrame(() => {
        document.getElementById("Comparison")?.focus();
      });
  }
  const matches = entries
    .map((x, i) => ({ ...x, i }))
    .filter(
      ({ beds, priceLakh }) =>
        (!bed || bed === beds) &&
        (!limit || priceLakh <= [0, 60, 100, 150][limit]),
    );
  return (
    <section id="Homes" className="wrap">
      <div className="piSectionTitle">
        <h2>{listing ? "Refine your search" : "The collection"}</h2>
        {!listing && (
          <a href={root + "/listings"} className="piLink">
            All listings
            <ArrowUpRight />
          </a>
        )}
      </div>
      <div className="criteria">
        <Picks
          label="Bedrooms"
          items={["Any size", "1 bed", "2 beds", "3 beds"]}
          value={bed}
          change={set}
        />
        <Picks
          label="Budget"
          items={["All budgets", "≤ ₹60L", "≤ ₹1Cr", "≤ ₹1.5Cr"]}
          value={limit}
          change={max}
        />
        <div data-astryx-theme="neutral">
          <Button
            label="Clear filters"
            variant="secondary"
            className="resetFilters"
            isDisabled={!bed && !limit}
            onClick={() => {
              set(0);
              max(0);
            }}
          />
        </div>
      </div>
      <p role="status">
        {matches.length
          ? matches.length + (matches.length === 1 ? " home." : " homes.")
          : "No homes match those filters."}
        {pair.length > 0 &&
          " " + pair.length + " of 2 selected for comparison."}
      </p>
      <div className="catalog piListings">
        {matches.map((x) => (
          <article key={x.slug}>
            <a href={"/real-estate/properties/" + x.slug}>
              <figure>
                <View i={x.i} />
                <span>{x.status}</span>
              </figure>
              <div>
                <h3>{x.name}</h3>
                <strong>{x.price}</strong>
              </div>
              <p>{area(x.i)}</p>
              <small>
                <BedDouble size={17} />
                {x.beds} bed{x.beds > 1 ? "s" : ""}
                <Maximize2 size={15} />
                {x.areaSqFt} sq ft
              </small>
            </a>
            <button
              className="piCompare"
              title={
                pair.length === 2 && !pair.includes(x.i)
                  ? "Remove one home to change the pair"
                  : undefined
              }
              aria-pressed={pair.includes(x.i)}
              disabled={pair.length === 2 && !pair.includes(x.i)}
              onClick={() => compare(x.i)}
            >
              {pair.includes(x.i) ? <Check size={16} /> : <Scale size={16} />}
              {pair.includes(x.i) ? "Remove" : "Compare"}
            </button>
          </article>
        ))}
      </div>
      {pair.length > 0 && (
        <section
          tabIndex={-1}
          id="Comparison"
          className="compareHomes"
          aria-label="Home comparison"
        >
          <div className="compareTitle">
            <h3>
              {pair.length === 1 ? "Choose one more home" : "Side by side"}
            </h3>
            <div data-astryx-theme="neutral">
              <Button
                variant="secondary"
                label="Clear comparison"
                className="resetFilters"
                onClick={() => choose([])}
              />
            </div>
          </div>
          <div className="propertyPair">
            {pair.map((i) => {
              const home = entries[i];
              return (
                <div key={home.slug}>
                  <a href={"/real-estate/properties/" + home.slug}>
                    <View i={i} />
                    <strong>{home.name}</strong>
                  </a>
                  <dl>
                    {[
                      ["Price", home.price],
                      ["Floor area", home.areaSqFt + " sq ft"],
                      ["Bedrooms", home.beds],
                      ["Status", home.status],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    className="outline"
                    aria-label={"Remove " + home.name}
                    onClick={() => choose(pair.filter((n) => n !== i))}
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </section>
  );
}

function Walkthrough() {
  const [room, select] = useState(0);
  const stops = [
    [
      "Arrival",
      "Try the route from the street to the front door. Check the lift, doorway widths and the tightest turn on the way in.",
      "home1",
    ],
    [
      "Living space",
      "Stand where the sofa would go. Look for glare, outlets and a clear route between the seats and the balcony.",
      "residence3",
    ],
    [
      "Outlook",
      "Open a window and listen. Check how much of the room neighbours can see, then try another visit at a different hour.",
      "residence5",
    ],
  ];
  return (
    <section className="viewingNotes wrap">
      <figure>
        <Pic
          key={room}
          src={stops[Math.max(room, 0)][2]}
          alt={stops[Math.max(room, 0)][0]}
        />
      </figure>
      <div>
        <h2>On your viewing</h2>
        {stops.map(([title, desc], i) => (
          <div key={title}>
            <button
              aria-expanded={room === i}
              onClick={() => select(room === i ? -1 : i)}
            >
              <span>0{i + 1}</span>
              {title}
              <span aria-hidden>{room === i ? "−" : "+"}</span>
            </button>
            {room === i && <p>{desc}</p>}
          </div>
        ))}
        <a className="piLink" href={root + "/contact"}>
          Arrange a viewing
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Checklist() {
  const tasks = [
    "Check the entrance and lift",
    "Measure the largest piece of furniture",
    "Open the windows and listen",
    "Test the balcony door",
    "Confirm the parking arrangement",
  ];
  const [checked, change] = useState<string[]>([]);
  return (
    <section className="wrap piCheck">
      <div>
        <h2>Take a closer look</h2>
        <p role="status">
          {checked.length} of {tasks.length} checked on this visit.
        </p>
        <button
          className="piLink"
          onClick={() => change([])}
          disabled={!checked.length}
        >
          Start again
        </button>
      </div>
      <div>
        {tasks.map((t) => (
          <label key={t}>
            <input
              type="checkbox"
              checked={checked.includes(t)}
              onChange={(e) =>
                change(
                  e.target.checked
                    ? [...checked, t]
                    : checked.filter((v) => v !== t),
                )
              }
            />
            {t}
          </label>
        ))}
      </div>
    </section>
  );
}
function Selection() {
  return (
    <section className="piSelection wrap">
      <h2>Room outdoors</h2>
      {[0, 1, 3].map((i, n) => (
        <article key={i}>
          <figure>
            <View i={i} inside />
          </figure>
          <div>
            <h3>{entries[i].name}</h3>
            <p>
              {
                [
                  "Two chairs fit under the curve of the balcony, leaving the full width of the living room open to the view.",
                  "Open the sliding doors and the timber deck becomes an extension of the dining area.",
                  "The ground-floor sitting room opens straight onto a private lawn behind the shared gate.",
                ][n]
              }
            </p>
            <p>{entries[i].desc}</p>
            <a href={url(i)} className="piLink">
              Explore {entries[i].name}
              <ArrowUpRight />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
function Facade() {
  return (
    <section className="piFacade wrap duo">
      <Model subject="facade">
        <Pic src="home0" alt="An example of stacked balconies" />
      </Model>
      <div>
        <h2>From the street</h2>
        <p>
          Look at how far the balconies project. In this sample building, each
          floor shades the windows below it. Turn the model to see how the
          screens change the view from the street.
        </p>
        <a href={url(0)} className="piLink">
          Visit The Balcony
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Opening({ section }: { section: keyof typeof pages }) {
  const content = pages[section];
  return (
    <section className={"piIntro pi-" + section}>
      <div>
        <h1>
          {section === "listings"
            ? "The listings"
            : section === "featured"
              ? "Featured homes"
              : section === "about"
                ? "Property Index"
                : section === "contact"
                  ? "Book a viewing"
                  : content[0]}
        </h1>
        <p>{content[1]}</p>
      </div>
      {section !== "listings" && <Pic hero src={content[2]} alt={content[0]} />}
    </section>
  );
}

function Property({ i }: { i: number }) {
  const [inside, toggle] = useState(false);
  const item = entries[i],
    next = (i + 1) % entries.length;
  return (
    <>
      <section className="piProperty">
        <div className="piHeadline">
          <div>
            <a className="piLink" href={root + "/listings"}>
              <ArrowLeft />
              All listings
            </a>
            <h1>{item.name}</h1>
          </div>
          <div>
            <strong>{item.price}</strong>
            <Ask g={g} item={g.options[i]} label="Book a viewing" />
          </div>
        </div>
        <figure>
          <div key={String(inside)}>
            <View i={i} inside={inside} eager />
          </div>
          <button aria-pressed={inside} onClick={() => toggle(!inside)}>
            <Eye size={18} />
            {inside ? "View outside" : "Look inside"}
          </button>
        </figure>
      </section>
      <section className="piFacts wrap">
        <div>
          <h2>At a glance</h2>
          <p>{item.extra}</p>
        </div>
        <dl>
          {[
            ["Bedrooms", item.beds],
            ["Floor area", item.areaSqFt + " sq ft"],
            ["Availability", item.status],
            ["Setting", area(i)],
            ["Amenity", amenity(i)],
          ].map(([key, text]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <FloorStudy home={i} />
      <section className="piGallery wrap">
        <h2>Both sides of the door</h2>
        <Album
          photos={[
            [item.photos[0], item.name + " exterior"],
            [item.photos[1], item.name + " interior"],
          ]}
        />
      </section>
      <a className="piNext" href={url(next)}>
        <Pic src={entries[next].img} alt="" />
        <div>
          <span>Next residence</span>
          <h2>{entries[next].name}</h2>
        </div>
        <ArrowRight />
      </a>
    </>
  );
}

function Prices() {
  return (
    <section className="piBands wrap">
      <h2>By bedroom count</h2>
      {[1, 2, 3].map((n) => (
        <div key={n}>
          <h3>
            {n} bedroom{n > 1 ? "s" : ""}
          </h3>
          {entries.map((x, i) =>
            n === x.beds ? (
              <a key={x.slug} href={url(i)}>
                {x.name}{" "}
                <span>
                  {x.price}
                  <ArrowUpRight size={18} />
                </span>
              </a>
            ) : null,
          )}
        </div>
      ))}
    </section>
  );
}

export default function Page({ section = "", detail }: Props) {
  const home = !section && detail === undefined;
  return (
    <Shell
      g={g}
      section={section}
      detail={detail !== undefined}
      opening={
        home ? (
          <Showcase />
        ) : detail !== undefined ? (
          <Property i={detail} />
        ) : (
          <Opening section={section as keyof typeof pages} />
        )
      }
    >
      {home ? (
        <>
          <Finder />
          <FloorStudy />
          <Walkthrough />
          <Questions g={g} />
        </>
      ) : section === "listings" ? (
        <>
          <Finder listing />
          <Prices />
          <Questions g={g} />
        </>
      ) : section === "featured" ? (
        <>
          <Selection />
          <Facade />
          <section className="piGallery wrap">
            <h2>Around the grounds</h2>
            <Album photos={g.album} />
          </section>
        </>
      ) : section === "about" ? (
        <>
          <section className="wrap piStatement">
            <h2>What makes a home fit?</h2>
            <div>
              <p>
                Start with the room you spend the most time in. A sheltered
                terrace might be worth more to you than an extra bedroom. A
                quiet corner could make the difference on the days you work from
                home.
              </p>
              <p>
                Property Index puts price, floor area and readiness side by side
                so you can narrow the list before a viewing.
              </p>
              <a href={root + "/listings"} className="piLink">
                Compare homes
                <ArrowUpRight />
              </a>
            </div>
          </section>
          <Prices />
          <Facade />
          <Questions g={g} />
        </>
      ) : section === "guide" ? (
        <>
          <Walkthrough />
          <Checklist />
          <Questions g={g} />
        </>
      ) : null}
    </Shell>
  );
}

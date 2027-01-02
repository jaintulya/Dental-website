"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Sun,
  MoonStar,
  Sprout,
  Search,
  Heart,
  ChevronDown,
} from "lucide-react";
import { Pic, Picks } from "@/studio/ui";
import {
  Shell,
  Ask,
  Questions,
  Album,
  type Props,
  type Guide,
} from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";

const feast = [entries[0], entries[2], entries[4]];
const price =
  "₹" +
  (
    Number(feast[0].price.slice(1)) +
    Number(feast[1].price.slice(1)) +
    2 * Number(feast[2].price.slice(1))
  ).toLocaleString("en-IN");
const g: Guide = {
  ...config,
  pages,
  options: [...config.options, "Feast for two · " + price],
};
const root = "/" + g.id;
const dishLink = (slug: string) => root + "/dishes/" + slug;

function Chilli() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 131 100"
      className="chilli"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M101 26Q109 1 126 5l-1 6q-14-1-18 17m-8-5 5 1 8 10 1 9-10-5-2 7-7-9-10 1 6-10Z" />
      <path
        fill="currentColor"
        d="M88 29C76 33 69 49 57 60 44 73 26 83 6 82q-5 2 2 4c38 15 93-5 102-45l-8-3-2 6-6-8-12 1Z"
      />
      <path stroke="var(--cream)" d="M59 65q8-6 15-17M48 74l3-2" />
      <path d="m46 39-9-8m24-5L59 12M34 55l-13-1" />
    </svg>
  );
}

function Feast() {
  return (
    <>
      <Scene name="lazySusan" travel={80}>
        <section className="fire">
          <div className="cloth" aria-hidden="true" />
          <div className="feastCopy">
            <small className="supperLabel">Vegetarian Indian kitchen</small>
            <h1 aria-label={"A feast for two at " + price}>
              A feast
              <br />
              <em>for two.</em>
              <Chilli />
            </h1>
            <p>
              Share paneer tikka and garden biryani, then enjoy a mango kulfi
              each.
            </p>
            <div className="feastButtons">
              <a className="btn" data-main="" href={root + "/contact"}>
                Table enquiry <ArrowUpRight size={20} />
              </a>
              <a className="lineLink" href="#menu">
                View menu <ChevronDown size={17} />
              </a>
            </div>
          </div>
          <figure>
            <div className="sideDishes" aria-hidden="true">
              <Pic src="food1" alt="" />
              <Pic src="table1" alt="" />
            </div>
            <a
              href={root + "/signatures"}
              aria-label={"Explore the feast for two, " + price}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- responsive transparent plate from the static export */}
              <img
                className="pic"
                alt="Garden biryani with lime, mint and pickled onions in a brass serving dish"
                src="/art/supper-rice-1237.webp"
                srcSet="/art/supper-rice-480.webp 480w, /art/supper-rice-800.webp 800w, /art/supper-rice-1237.webp 1237w"
                sizes="(max-width:700px) 82vw, 46vw"
                width="1237"
                height="1237"
                fetchPriority="high"
              />
              <span className="seal">
                <span>For two</span>
                <b>{price}</b>
                <span>3 courses</span>
              </span>
            </a>
          </figure>
        </section>
      </Scene>
      <div className="serving">
        <span>
          <Sun /> Lunch <b>12 – 3 pm</b>
        </span>
        <span>
          <MoonStar /> Dinner <b>6 – 11 pm</b>
        </span>
        <span>
          <Sprout /> Vegetarian kitchen
        </span>
      </div>
    </>
  );
}

function Courses() {
  const [index, set] = useState(0);
  const current = feast[index];
  return (
    <section className="atTable wrap duo" id="feast">
      <TableNotes key={index} course={index} />
      <div className="stack">
        <small className="supperLabel">The feast for two · {price}</small>
        <Picks
          items={["Grill", "Rice", "Sweet"]}
          label="Course"
          value={index}
          change={set}
        />
        <div aria-live="polite" className="stack">
          <h2>{current.name}</h2>
          <p>
            {
              [
                current.note,
                "Break the seal at the table for the first rush of saffron and mint. Dig down to the bottom for the spiced vegetables.",
                current.note,
              ][index]
            }
          </p>
          <a className="lineLink" href={dishLink(current.slug)}>
            Dish details <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Menu({ page = false }: { page?: boolean }) {
  const [saved, save] = useState<string[]>([]);
  const [onlySaved, showSaved] = useState(false);
  const [q, search] = useState(""),
    [n, set] = useState(0);
  const groups = [
    "All",
    "Vegan",
    "Vegetarian",
    "Grilled",
    "Small plates",
    "Mains",
    "Dessert",
    "Drinks",
  ];
  const found = entries.filter(
    (x) =>
      (!onlySaved || saved.includes(x.slug)) &&
      (!n ||
        x.extra.includes(groups[n]) ||
        (groups[n] === "Vegetarian" && x.extra.includes("Vegan"))) &&
      [x.name, x.desc, x.note, x.extra]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const Heading = page ? "h1" : "h2";
  const DishHeading = page ? "h2" : "h3";
  return (
    <section className="wrap supperMenu" id="menu">
      <div className="menuIntro">
        <div>
          <small className="supperLabel">Lunch &amp; dinner</small>
          <Heading>
            Our <em>menu</em>
          </Heading>
        </div>
        <label>
          <Search size={20} />
          <input
            aria-label="Search the menu"
            placeholder="Search the menu"
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <Picks value={n} items={groups} change={set} label="Menu filter" />
      <div className="savedDishes">
        <button
          aria-pressed={onlySaved}
          onClick={() => {
            showSaved(!onlySaved);
            search("");
            set(0);
          }}
          disabled={!saved.length && !onlySaved}
        >
          {onlySaved ? "Back to menu" : "Favourites (" + saved.length + ")"}
        </button>
        <span role="status">
          {found.length} {found.length === 1 ? "dish" : "dishes"}
        </span>
      </div>
      <div className="plateList" aria-live="polite">
        {found.map((x) => (
          <div className="dishRow" key={x.slug}>
            <a className="plate" href={dishLink(x.slug)}>
              <Pic src={x.img} alt="" sizes="(max-width:700px) 22vw, 10vw" />
              <div>
                <DishHeading>{x.name}</DishHeading>
                <p>{x.desc}</p>
                <small>{x.extra}</small>
              </div>
              <b>
                {x.price}
                <ArrowUpRight size={18} />
              </b>
            </a>
            <button
              className="saveDish"
              aria-pressed={saved.includes(x.slug)}
              aria-label={"Favourite " + x.name}
              onClick={() => {
                if (saved.includes(x.slug)) {
                  save(saved.filter((slug) => slug !== x.slug));
                  if (saved.length === 1) showSaved(false);
                } else save([...saved, x.slug]);
              }}
            >
              <Heart
                size={19}
                fill={saved.includes(x.slug) ? "currentColor" : "none"}
              />
            </button>
          </div>
        ))}
        {!found.length && (
          <button
            className="outline"
            onClick={() => {
              showSaved(false);
              search("");
              set(0);
            }}
          >
            No dishes found · Reset
          </button>
        )}
      </div>
      <p className="menuFoot">
        Please tell us about any allergies before ordering. We use shared
        equipment in the kitchen.
      </p>
    </section>
  );
}

function Kitchen({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className="supperStory duo wrap">
      <div className="stack">
        <small className="supperLabel">Our kitchen</small>
        <Heading>
          Pass the <em>bhajji.</em>
        </Heading>
        <p>
          Every morning we grate sweetcorn straight into a bowl of gram flour.
          The first spoonful hits the oil before the dining room lights come on.
        </p>
        {page ? (
          <p>
            The crisp edges of that first batch go to the kitchen crew. The rest
            goes out to the long table with a bowl of mint chutney and enough
            spoons to pass around.
          </p>
        ) : (
          <a className="lineLink" href={root + "/story"}>
            Meet the kitchen <ArrowUpRight size={18} />
          </a>
        )}
      </div>
      <figure>
        <Pic hero={page} src="food3" alt="Cook at the open kitchen counter" />
        <Pic src="food1" alt="Corn bhajji with mint chutney" sizes="22vw" />
      </figure>
    </section>
  );
}

function Room({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className="supperRoom wrap">
      <small className="supperLabel">Dining gallery</small>
      <Heading>
        Inside <em>Supper.</em>
      </Heading>
      <Album
        photos={
          page
            ? [
                ...g.album,
                ["food1", "Corn bhajji"],
                ["food0", "Paneer makhani"],
              ]
            : [g.album[0], g.album[4], g.album[5]]
        }
      />
      {!page && (
        <a className="lineLink" href={root + "/gallery"}>
          All photographs <ArrowUpRight size={18} />
        </a>
      )}
    </section>
  );
}

function Dish({ index }: { index: number }) {
  const item = entries[index],
    next = entries[(index + 1) % entries.length];
  return (
    <>
      <section className="dishPage duo wrap">
        <div className="stack">
          <a className="lineLink" href={root + "/menu"}>
            <ArrowLeft size={17} /> Our menu
          </a>
          <h1>{item.name}</h1>
          <strong className="dishPrice">{item.price}</strong>
          <p>{item.note}</p>
          <small>{item.extra}</small>
          <Ask g={g} item={item.name} />
        </div>
        <Pic hero src={item.img} alt={item.name} />
      </section>
      <div className="wrap dishAlbum">
        <h2>
          At the <em>table.</em>
        </h2>
        <Album
          photos={item.photos.map((src, i) => [
            src,
            i ? "The dining room" : item.name,
          ])}
        />
        <a className="nextStudy" href={dishLink(next.slug)}>
          <small>Next dish</small>
          {next.name} <ArrowRight />
        </a>
      </div>
    </>
  );
}

function TableNotes({ course }: { course: number }) {
  const [open, flip] = useState(false);
  const [title, line] = [
    [
      "Mint & lime",
      "Dip a hot corner of paneer into cool chutney. Save the charred onion petals for the last bite.",
    ],
    [
      "Cooling raita",
      "Spoon a little curd alongside the rice so the saffron stays fragrant. Finish with a pinch of pickled onion.",
    ],
    [
      "A final crunch",
      "Let the kulfi soften for a moment. Scatter toasted pistachio over each slice just before serving.",
    ],
  ][course];
  return (
    <figure className="tableNotes">
      <div className={open ? "turnDish flipped" : "turnDish"}>
        <Pic src={feast[course].img} alt={feast[course].name} />
        <div className="plateBack" aria-hidden={!open}>
          <small>FROM THE KITCHEN</small>
          <strong>{title}</strong>
          <span>{line}</span>
        </div>
      </div>
      <figcaption>0{course + 1} / 03</figcaption>
      <button type="button" aria-expanded={open} onClick={() => flip(!open)}>
        {open ? "Show dish" : "Kitchen notes"} <span aria-hidden>↻</span>
      </button>
    </figure>
  );
}

export default function Page({ section = "", detail }: Props) {
  const home = !section && detail === undefined;
  const banner =
    section === "contact" || section === "signatures" ? pages[section] : null;
  return (
    <Shell
      g={g}
      section={section}
      detail={detail !== undefined}
      opening={
        banner ? (
          <section className="supperBanner">
            <div className="stack">
              <h1>{banner[0]}</h1>
              <p>{banner[1]}</p>
            </div>
            <Pic
              src={banner[2]}
              hero
              alt={
                section === "contact"
                  ? "Dining room"
                  : "A spread of dishes on the table"
              }
            />
          </section>
        ) : (
          <></>
        )
      }
    >
      {home && <Feast />}
      {detail !== undefined && <Dish index={detail} />}
      {(home || section === "signatures") && <Courses />}
      {(home || section === "menu") && <Menu page={!home} />}
      {(home || section === "story") && <Kitchen page={!home} />}
      {(home || section === "gallery" || section === "story") && (
        <Room page={section === "gallery"} />
      )}
      <Questions g={g} />
    </Shell>
  );
}

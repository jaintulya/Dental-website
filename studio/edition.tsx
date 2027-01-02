"use client";
import { useState, type ReactNode } from "react";
import {
  Album,
  Ask,
  Shell,
  Feature,
  Notes,
  Questions,
  type Guide,
  type Props,
} from "./site";
import { Pic, Picks } from "./ui";
export type Item = {
  slug: string;
  name: string;
  desc: string;
  price: string;
  img: string;
  extra: string;
  note?: string;
  photos: string[];
};
export type Edition = Guide & {
  items: Item[];
  folder: string;
  plans: string[][];
  stories: Record<string, string>;
  spot: string;
  packages: string[][];
};
export function Index({ g, filter = false }: { g: Edition; filter?: boolean }) {
  const [i, set] = useState(0);
  return (
    <section className="wrap stack directory">
      <h2>{g.spot}</h2>
      {filter && (
        <Picks
          label="Explore options"
          items={["All", ...g.items.map((x) => x.name)]}
          value={i}
          change={set}
        />
      )}
      <div aria-live="polite" className="catalog">
        {g.items.map((x, n) =>
          i && i !== n + 1 ? null : (
            <a key={x.slug} href={"/" + g.id + "/" + g.folder + "/" + x.slug}>
              <Pic
                src={x.img}
                alt={x.name}
                sizes="(max-width:700px) 90vw, 33vw"
              />
              <small>
                0{n + 1}　/　{x.price}
              </small>
              <h3>{x.name} ↗</h3>
              <p>{x.desc}</p>
            </a>
          ),
        )}
      </div>
    </section>
  );
}
export function Book({
  g,
  section = "",
  detail = -1,
  hero,
  tool,
  where,
  second,
  other,
  tail,
  insert,
}: Props & {
  g: Edition;
  hero: ReactNode;
  tool: ReactNode;
  where: string;
  second?: ReactNode;
  other?: string;
  tail?: ReactNode;
  insert?: ReactNode;
}) {
  const item = g.items[detail],
    home = !section && !item,
    keys = Object.keys(g.pages),
    root = "/" + g.id;
  const next = g.items[(detail + 1) % g.items.length];
  const stories = keys.filter(
    (x) =>
      ![
        "contact",
        "gallery",
        "portfolio",
        where,
        other,
        "plans",
        "pricing",
        "packages",
        "services",
      ].includes(x),
  );
  const feature = (key: string, reverse = false) => (
    <Feature
      key={key}
      title={g.pages[key][0]}
      image={g.pages[key][2]}
      copy={g.pages[key][1] + " " + g.stories[key]}
      reverse={reverse}
      href={root + "/" + key}
      label={"Explore " + g.pages[key][0].toLowerCase()}
    />
  );
  const gallery = (
    <section className="wrap stack">
      <h2>
        {
          (
            {
              gym: "Tour the gym",
              salon: "The lookbook",
              restaurant: "Inside the kitchen",
              "real-estate": "Building exteriors",
              "interior-design": "Details in context",
              "hotel-resort": "Along the shore",
              coaching: "The classroom & tutors",
              "car-detailing": "Studio process",
              spa: "Around the spa",
              "hostel-pg": "Shared spaces",
              "event-planner": "Tables, stages & lighting",
            } as Record<string, string>
          )[g.id]
        }
      </h2>
      <Album
        photos={home ? g.album.slice(-4) : g.album}
        filter={!home && !!g.album[0][2]}
      />
    </section>
  );
  const prices = (
    <Notes
      title={
        g.id === "restaurant"
          ? "At the table"
          : g.pages.packages?.[0] ||
            g.pages.pricing?.[0] ||
            "Rates & inclusions"
      }
      rows={g.packages.length ? g.packages : g.plans}
    />
  );
  const index = <Index g={g} filter={!home && g.items.length <= 4} />;
  const body =
    section === where
      ? tool
      : section === other
        ? second
        : [
              "gallery",
              "portfolio",
              "facilities",
              "lookbook",
              "team",
              "faculty",
            ].includes(section)
          ? gallery
          : ["pricing", "plans", "packages"].includes(section)
            ? prices
            : [
                  "rooms",
                  "courses",
                  "treatments",
                  "services",
                  "programs",
                  "projects",
                  "listings",
                  "featured",
                ].includes(section)
              ? index
              : null;
  return (
    <Shell g={g} section={section} detail={!!item}>
      {item ? (
        <>
          <section className="wrap duo item">
            <div className="stack">
              <a className="lineLink" href={root}>
                ← {g.mark}
              </a>
              <small>{item.price}</small>
              <h1>{item.name}</h1>
              <p className="lead">{item.desc}</p>
              <p>{item.extra}</p>
              {item.note && <p className="tasteNote">{item.note}</p>}
              <Ask g={g} item={item.name} />
            </div>
            <Pic hero src={item.img} alt={item.name} />
          </section>
          {tail}
          {insert}
          <section className="wrap stack">
            <h2>
              {g.id === "restaurant"
                ? "At the table"
                : g.id === "event-planner"
                  ? "Inside the occasion"
                  : g.id === "real-estate"
                    ? "Property views"
                    : g.id === "hostel-pg"
                      ? "Shared facilities"
                      : g.spot}
            </h2>
            <Album
              photos={item.photos.map((src) => [
                src,
                g.album.find((p) => p[0] === src)?.[1] || item.name,
              ])}
            />
            {next && next !== item && (
              <a
                className="nextStudy"
                href={root + "/" + g.folder + "/" + next.slug}
              >
                <small>EXPLORE NEXT</small>
                {next.name} ↗
              </a>
            )}
          </section>
          <Questions g={g} />
        </>
      ) : home ? (
        <>
          {hero}
          {g.id === "real-estate" || g.id === "interior-design" ? (
            <>
              {tool}
              {insert}
              {second}
              {stories.map((k, i) => feature(k, i === 1))}
              {prices}
              {gallery}
            </>
          ) : g.id === "restaurant" || g.id === "salon" ? (
            <>
              {second}
              {tool}
              {insert}
              {stories[0] && feature(stories[0], true)}
              {prices}
              {gallery}
              {stories[1] && feature(stories[1])}
            </>
          ) : g.id === "hotel-resort" || g.id === "hostel-pg" ? (
            <>
              {tool}
              {insert}
              {index}
              {g.id === "hotel-resort"
                ? feature("experiences", true)
                : stories[0] && feature(stories[0], true)}
              {second}
              {gallery}
            </>
          ) : (
            <>
              {tool}
              {insert}
              {stories[0] && feature(stories[0], true)}
              {second}
              {index}
              {(g.packages.length > 0 || g.id === "event-planner") && prices}
              {stories[1] && feature(stories[1])}
              {gallery}
            </>
          )}
          <Questions g={g} />
        </>
      ) : section !== "contact" ? (
        <>
          {body}
          {insert}
          {g.stories[section] && (
            <section className="wrap duo fieldnote">
              <h2>{g.stories[section]}</h2>
              <div className="stack">
                <small>{g.hours}</small>
                <Ask g={g} item={g.options[0]} />
              </div>
            </section>
          )}
          {!body ? (
            <>
              <div className="wrap">
                <Album photos={g.album.slice(1, 3)} />
              </div>
              <Notes rows={g.plans} title={g.subject} />
            </>
          ) : body === tool &&
            ["real-estate", "restaurant", "interior-design"].includes(g.id) ? (
            prices
          ) : body === gallery && section === "portfolio" ? (
            index
          ) : body === index ? (
            prices
          ) : body === prices ? (
            index
          ) : body === tool && ["event-planner", "salon"].includes(g.id) ? (
            prices
          ) : body === gallery && g.id === "car-detailing" ? (
            tool
          ) : body === gallery ? (
            <Questions g={g} />
          ) : (
            index
          )}
          {(section === "packages" || section === "pricing") && (
            <Questions g={g} />
          )}
          {!body && <Questions g={g} />}
        </>
      ) : null}
    </Shell>
  );
}

"use client";
import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Nav, Pic, Modal, Select, FAQs } from "./ui";
import { sites, type Site } from "./registry";
import { day } from "./math";
import "./site.css";
export type Photo = [string, string, string?];
export type Article = [string, string, string];
export type Pages = Record<string, Article>;
export type Guide = {
  id: Site;
  theme: string;
  mark: ReactNode;
  pages: Pages;
  action: string;
  subject: string;
  options: string[];
  hours: string;
  extras?: [string, string[]][];
  date?: boolean;
  faq: string[][];
  album: Photo[];
  close: string;
};
export type Props = { section?: string; detail?: number };
export function Copy({ text }: { text: string }) {
  const ref = useRef<HTMLTextAreaElement>(null),
    [status, say] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      say("Copied. Nothing was sent.");
    } catch {
      ref.current?.focus();
      ref.current?.select();
      say("Select and copy the draft manually.");
    }
  }
  return (
    <div className="letter">
      <textarea
        aria-label="Sample WhatsApp message"
        ref={ref}
        value={text}
        rows={6}
        readOnly
      />
      <button className="btn" onClick={copy}>
        Copy sample message
      </button>
      <p role="status">{status}</p>
    </div>
  );
}
export function Message({
  guide: g,
  initial,
}: {
  guide: Guide;
  initial?: string;
}) {
  const [choice, pick] = useState(initial || g.options[0]),
    [extras, change] = useState(g.extras?.map((x) => x[1][0]) || []),
    [when, date] = useState(""),
    [leave, until] = useState("");
  const options = g.options.includes(choice)
    ? g.options
    : [choice, ...g.options];
  const stay = g.id === "hotel-resort";
  const error =
    when && when < day()
      ? "Choose today or a future date."
      : stay && leave && (!when || leave <= when)
        ? "Choose a check-out date after check-in."
        : "";
  const text = [
    "Hello, I’d like to ask about " + choice + ".",
    ...(g.extras || []).map(([key], i) => key + " — " + extras[i]),
    when ? (stay ? "Check-in" : "Preferred date") + " — " + when : "",
    leave ? "Check-out — " + leave : "",
    "Could you share the details and next steps?",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <div className="request stack">
      <small>DEMO ENQUIRY · COPY ONLY</small>
      <Select
        label={g.subject}
        value={choice}
        options={options}
        change={pick}
      />
      {g.extras?.map(([label, opts], i) => (
        <Select
          key={label}
          label={label}
          options={opts}
          value={extras[i]}
          change={(x) => change(extras.map((v, n) => (i === n ? x : v)))}
        />
      ))}
      {g.date && (
        <label>
          {stay ? "Preferred check-in" : "Preferred date"} (optional)
          <input
            type="date"
            value={when}
            onChange={(e) => date(e.target.value)}
          />
        </label>
      )}
      {stay && (
        <label>
          Preferred check-out (optional)
          <input
            type="date"
            value={leave}
            onChange={(e) => until(e.target.value)}
          />
        </label>
      )}
      <p>
        This fictional business has no inbox. Preview its WhatsApp message here.
        Nothing is sent or reserved.
      </p>
      {error ? <p role="alert">{error}</p> : <Copy key={text} text={text} />}
    </div>
  );
}
export function Ask({
  g,
  item,
  label,
}: {
  g: Guide;
  item: string;
  label?: string;
}) {
  const [open, set] = useState(false);
  return (
    <>
      <button className="btn sampleAction" onClick={() => set(true)}>
        {label || g.action} <ArrowUpRight size={17} />
      </button>
      {open && (
        <Modal title={g.action} close={() => set(false)}>
          <Message guide={g} initial={item} />
        </Modal>
      )}
    </>
  );
}
export function Album({
  photos,
  filter = false,
  style = "",
}: {
  photos: Photo[];
  filter?: boolean;
  style?: string;
}) {
  const [n, set] = useState(-1),
    [category, choose] = useState("All"),
    touch = useRef<number | null>(null);
  const tags = Array.from(
    new Set(["All", ...photos.map((x) => x[2] || "All")]),
  );
  const list = photos.filter((x) => category === "All" || x[2] === category);
  const move = (i: number) => set((n + i + list.length) % list.length);
  return (
    <div className={"album " + style}>
      {filter && (
        <div className="row taglist">
          {tags.map((x) => (
            <button
              key={x}
              className="outline"
              aria-pressed={x === category}
              onClick={() => choose(x)}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className="prints" aria-live="polite">
        {list.map(([src, alt], i) => (
          <button
            key={src}
            onClick={() => set(i)}
            aria-label={"Enlarge " + alt}
          >
            <Pic src={src} alt={alt} sizes="(max-width:700px) 90vw, 34vw" />
            <span>{alt} ↗</span>
          </button>
        ))}
      </div>
      {list[n] && (
        <Modal
          title={list[n][1]}
          close={() => set(-1)}
          keys={(key) => {
            if (key === "ArrowLeft") move(-1);
            if (key === "ArrowRight") move(1);
          }}
        >
          <div
            className="lightbox"
            onTouchStart={(e) => {
              touch.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const d = touch.current - e.changedTouches[0].clientX;
              if (Math.abs(d) > 45) move(d > 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <Pic
              hero
              key={list[n][0]}
              src={list[n][0]}
              alt={list[n][1]}
              sizes="90vw"
            />
            {list.length > 1 && (
              <div className="row">
                <button
                  className="outline"
                  aria-label="Previous photo"
                  onClick={() => move(-1)}
                >
                  <ChevronLeft />
                </button>
                <span aria-live="polite">
                  {n + 1} / {list.length}
                </span>
                <button
                  className="outline"
                  aria-label="Next photo"
                  onClick={() => move(1)}
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
export function Feature({
  title,
  image,
  copy,
  href,
  label,
  reverse = false,
  kicker,
}: {
  title: string;
  image: string;
  copy: string;
  href?: string;
  label?: string;
  reverse?: boolean;
  kicker?: string;
}) {
  return (
    <section className={"duo wrap feature " + (reverse ? "reverse" : "")}>
      <figure>
        <Pic src={image} alt={title} />
      </figure>
      <div className="stack">
        {kicker && <small>{kicker}</small>}
        <h2>{title}</h2>
        <p>{copy}</p>
        {href && (
          <a className="lineLink" href={href}>
            {label} ↗
          </a>
        )}
      </div>
    </section>
  );
}
export function Notes({ rows, title }: { rows: string[][]; title?: string }) {
  return (
    <section className="notes wrap">
      {title && <h2>{title}</h2>}
      {rows.map(([k, p, d], i) => (
        <div key={k}>
          <small>0{i + 1}</small>
          <h3>{k}</h3>
          <p>{p}</p>
          {d && <strong>{d}</strong>}
        </div>
      ))}
    </section>
  );
}
const questionHeadings: Record<Site, string> = {
  "real-estate": "Questions before a viewing",
  "interior-design": "Working with the studio",
  "hotel-resort": "Before you travel",
  coaching: "Class questions",
  "car-detailing": "Aftercare & cover",
  spa: "Before your ritual",
  "hostel-pg": "Moving in",
  "event-planner": "Planning questions",
  "wedding-photography": "Your day, your questions",
  dentist: "Before your appointment",
  gym: "First session FAQ",
  salon: "Before your visit",
  restaurant: "Around the table",
};
export function Questions({ g }: { g: Guide }) {
  return (
    <section className="questions wrap duo">
      <h2>{questionHeadings[g.id]}</h2>
      <div>
        <FAQs items={g.faq} />
      </div>
    </section>
  );
}
export function Gallery({
  g,
  title = "In pictures",
  filter = false,
}: {
  g: Guide;
  title?: string;
  filter?: boolean;
}) {
  return (
    <section className="wrap stack">
      <h2>{title}</h2>
      <Album photos={g.album} filter={filter} />
    </section>
  );
}
export function Shell({
  g,
  section = "",
  children,
  detail = false,
  opening,
}: {
  opening?: ReactNode;
  g: Guide;
  section?: string;
  children: ReactNode;
  detail?: boolean;
}) {
  const guidance: Record<string, string> = {
    gym: "Choose a training plan and the day you would like to try a class. Your first session includes a tour of the training floor.",
    salon:
      "Pick the shape closest to your reference. Bring a photo of your usual finish to help the stylist judge length and texture.",
    restaurant:
      "Choose lunch or dinner and the number of guests. For a longer table, select group dining.",
    "event-planner":
      "Choose an occasion, a guest count and the atmosphere you have in mind. A first conversation covers the venue, the date and the parts you would like us to handle.",
    "wedding-photography":
      "Start with the ceremony you most want to remember. Choose stills, film or both, then add the date if you know it. We can discuss albums after you decide on coverage.",
    "real-estate":
      "Select the home you want to see. During a walkthrough we can compare the plan with the rooms, step out onto the balcony and check parking access.",
    "interior-design":
      "Tell us which design service you need and which finishes appeal to you. A rough sketch or a room photograph is enough for a first discussion.",
    "hotel-resort":
      "Choose a room and party size, then add travel dates. Breakfast is included. For a quieter room, ask about the garden side.",
    spa: "Choose a ritual and a day. Leave a little time on either side of the session to change and enjoy tea.",
    coaching:
      "Select a course and teaching format. The first discussion covers the syllabus, weekly routine and a sample exercise.",
    "car-detailing":
      "Choose the vehicle size and finish you’re considering. The studio inspects the surface before confirming timing.",
    "hostel-pg":
      "Choose an occupancy and a day for a walkthrough. Ask to see the storage, study desk and meal hall as well as the room.",
  };
  const page = g.pages[section],
    root = "/" + g.id,
    contact = section === "contact";
  return (
    <div
      className={g.theme + " publication"}
      data-section={detail ? "detail" : section || "home"}
    >
      <Nav
        id={g.id}
        mark={g.mark}
        links={Object.entries(g.pages)
          .filter(([key]) => key !== "contact")
          .map(([key, x]) => [key, x[0]])}
        active={section}
        action={
          <a href={root + "/contact"} className="btn">
            {g.action}
          </a>
        }
      />
      <main id="main">
        {opening ??
          (page && (
            <section className="chapter">
              <div className="stack">
                <a className="lineLink" href={root}>
                  ← {sites[g.id][1]}
                </a>
                <h1>{page[0]}</h1>
                <p>{contact ? guidance[g.id] || page[1] : page[1]}</p>
              </div>
              <Pic src={page[2]} hero alt={page[0]} />
            </section>
          ))}
        {contact ? (
          <>
            <section className="wrap duo correspondence">
              <div className="stack">
                <small>ILLUSTRATIVE HOURS</small>
                <h2>{g.hours}</h2>
                <p>{g.close}</p>
              </div>
              <Message guide={g} />
            </section>
            <Questions g={g} />
          </>
        ) : (
          children
        )}
        {!contact && (
          <section className="farewell wrap">
            <div>
              <small>{g.hours}</small>
              <h2>{g.close}</h2>
            </div>
            <a className="btn" href={root + "/contact"}>
              {g.action} <ArrowUpRight />
            </a>
          </section>
        )}
      </main>
      <footer>
        <a href={root} className="logo">
          {g.mark}
        </a>
        <div className="endlinks">
          {Object.entries(g.pages).map(([key, v]) => (
            <a key={key} href={root + "/" + key}>
              {v[0]}
            </a>
          ))}
          {detail && <a href={root}>Back home</a>}
        </div>
      </footer>
      <aside aria-label="Demo disclosure" className="disclosure">
        <strong>Portfolio demonstration by Tulya Jain.</strong> All business
        information and details presented on this website are fictional or
        illustrative.
      </aside>
    </div>
  );
}

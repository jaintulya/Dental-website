"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- Use document links for the static export. Prefetching dynamic segments requests missing RSC files on this host. */
import { useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Plus,
  MoveHorizontal,
} from "lucide-react";
import { Pic, Picks } from "@/studio/ui";
import { Model } from "@/studio/model";
import { Plan } from "@/studio/plan";
import {
  Shell,
  Album,
  Ask,
  Questions,
  type Guide,
  type Props,
} from "@/studio/site";
import { Scene } from "@/studio/scroll-study";
import { pages } from "./sections";
import { entries, config } from "./data";
import "./brand.css";
import "./direction.css";

const g: Guide = { ...config, pages };
const root = "/interior-design";
const project = (n: number) => root + "/projects/" + entries[n].slug;
const roomNames = ["Living", "Kitchen", "Bedroom"];
const tour = [
  {
    alt: "Light falling across a linen sofa and smoked oak table by the courtyard",
    detail: "Paper pendant",
    note: "A wide paper shade softens the light over the sofa.",
    x: 69,
    y: 29,
  },
  {
    alt: "A sunlit stone island with bronze pendant lights and a view of the garden",
    detail: "Stone island",
    note: "The grain continues down the side in a waterfall edge.",
    x: 66,
    y: 65,
  },
  {
    alt: "An ivory bed against a woven cane headboard in morning light",
    detail: "Woven headboard",
    note: "A full-width cane panel ties the bed and bedside ledge together.",
    x: 64,
    y: 50,
  },
];
function Photo({
  i,
  eager = false,
  sizes = "(max-width: 700px) 1130px, (max-width: 1100px) 1450px, 100vw",
  decorative = false,
}: {
  i: number;
  eager?: boolean;
  sizes?: string;
  decorative?: boolean;
}) {
  const base = "/art/atelier" + i;
  // The static export uses locally encoded WebP files at their native widths.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="pic"
      src={base + ".webp"}
      alt={decorative ? "" : tour[i].alt}
      width="1672"
      height="941"
      sizes={sizes}
      srcSet={
        base +
        "-sm.webp 480w, " +
        base +
        "-md.webp 960w, " +
        base +
        ".webp 1672w"
      }
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

function Walkthrough() {
  const [i, set] = useState(0);
  const [open, toggle] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const room = tour[i];
  function show(n: number) {
    toggle(false);
    set((n + tour.length) % tour.length);
  }
  return (
    <Scene name="oakOpening" travel={46}>
      <section
        className="roomTour"
        aria-label="Room tour"
        aria-roledescription="carousel"
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
          if (e.key === "ArrowLeft") show(i - 1);
          if (e.key === "ArrowRight") show(i + 1);
        }}
        onTouchStart={(e) => {
          start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.x,
            dy = e.changedTouches[0].clientY - start.current.y;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.7)
            show(i + (dx < 0 ? 1 : -1));
          start.current = null;
        }}
      >
        <div className="roomDoors">
          <span>
            {tour.map((r, n) => (
              <div key={r.detail} aria-hidden={i !== n} className="roomStill">
                <Photo i={n} eager={!n} />
              </div>
            ))}
          </span>
        </div>
        <div className="coverText">
          <h1>
            Space to
            <br />
            slow down.
          </h1>
          <p>
            Residential interiors, from the first sketch to the final fitting.
          </p>
          <a className="btn" href="#Projects">
            Explore projects <ArrowDown size={19} />
          </a>
        </div>
        <div className="pointFrame" data-room={i}>
          <div className="pointPhoto">
            <div
              className="roomPoint"
              style={
                { "--x": room.x + "%", "--y": room.y + "%" } as CSSProperties
              }
            >
              <button
                aria-expanded={open}
                aria-describedby={open ? "roomNote" : undefined}
                aria-label={room.detail}
                onBlur={() => toggle(false)}
                onClick={() => toggle(!open)}
              >
                <Plus size={21} />
              </button>
              {open && (
                <aside id="roomNote">
                  <strong>{room.detail}</strong>
                  <p>{room.note}</p>
                </aside>
              )}
            </div>
          </div>
        </div>
        <div className="tourControls">
          <div className="tourStepper">
            <button aria-label="Previous room" onClick={() => show(i - 1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next room" onClick={() => show(i + 1)}>
              <ArrowRight />
            </button>
          </div>
          <div className="frameCount" aria-hidden="true">
            0{i + 1}
            <i>
              <b style={{ transform: "translateX(" + i * 100 + "%)" }} />
            </i>
            03
          </div>
          <a href={project(i)} aria-live="polite">
            {entries[i].name}
            <ArrowUpRight size={18} />
          </a>
          <div className="tourIndex">
            {entries.map((entry, n) => (
              <button
                key={entry.slug}
                aria-pressed={n === i}
                aria-label={"Show " + entry.name}
                onClick={() => show(n)}
              >
                <Photo i={n} sizes="120px" decorative />
              </button>
            ))}
          </div>
        </div>
      </section>
    </Scene>
  );
}

function RoomIndex({ full = false }: { full?: boolean }) {
  const [room, pick] = useState(0);
  return (
    <section className="roomIndex wrap" id="Projects">
      <div className="editionTitle">
        <h2>{full ? "Room studies" : "Selected spaces"}</h2>
        {full ? (
          <Picks
            label="Room"
            items={["All rooms", ...roomNames]}
            value={room}
            change={pick}
          />
        ) : (
          <a className="studioLink" href={root + "/projects"}>
            All projects <ArrowUpRight />
          </a>
        )}
      </div>
      <div className="folioGrid" aria-live="polite">
        {entries.map((entry, n) =>
          room && room !== n + 1 ? null : (
            <a href={project(n)} key={entry.slug}>
              <figure>
                <Photo i={n} sizes="(max-width:700px) 100vw, 55vw" />
              </figure>
              <div>
                <h3>{entry.name}</h3>
                <span>{entry.price}</span>
                <ArrowUpRight />
              </div>
              <p>{entry.desc}</p>
            </a>
          ),
        )}
      </div>
    </section>
  );
}

const materials = [
  [
    ["Oak", "#a57b59"],
    ["Linen", "#e4dacf"],
    ["Olive", "#56533b"],
  ],
  [
    ["Limestone", "#c1b6a4"],
    ["Chalk", "#ede9e1"],
    ["Bronze", "#755444"],
  ],
  [
    ["Cane", "#c29966"],
    ["Clay", "#a45d42"],
    ["Walnut", "#523725"],
  ],
];
function Materials() {
  const [i, set] = useState(0);
  return (
    <Scene name="grainSamples" travel={68}>
      <section className="wrap sampleBoard">
        <div className="sampleText">
          <h2>Material library</h2>
          <Picks
            label="Texture"
            items={["Oak", "Stone", "Cane"]}
            value={i}
            change={set}
          />
          <div aria-live="polite">
            <p>
              {
                [
                  "Quarter-sawn oak gives the long panels a straight grain. Soft linen breaks up the rhythm of the timber.",
                  "A honed stone worktop takes the glare out of the task lights. A brushed bronze fitting picks up its warmer veins.",
                  "Open weave brings a fine texture to the headboard. A walnut frame keeps the cane taut.",
                ][i]
              }
            </p>
            <div className="finishSamples">
              {materials[i].map(([name, color]) => (
                <span key={name}>
                  <i style={{ backgroundColor: color }} />
                  {name}
                </span>
              ))}
            </div>
            <a className="studioLink" href={project(i)}>
              {entries[i].name}
              <ArrowUpRight />
            </a>
          </div>
        </div>
        <figure className="materialTray">
          <div className="trayImage" key={i}>
            <Pic src={entries[i].img} alt={entries[i].name} />
          </div>
          <div className="swatchFan">
            {["Oak", "Stone", "Cane"].map((label, n) => (
              <button
                key={label}
                className="sampleChip"
                aria-pressed={i === n}
                aria-label={"Preview " + label}
                onClick={() => set(n)}
              >
                <span>{label}</span>
              </button>
            ))}
          </div>
        </figure>
      </section>
    </Scene>
  );
}

function StudioNotes({ studio = false }: { studio?: boolean }) {
  const [i, set] = useState(0);
  const phases = [
    [
      "Measure",
      "A morning in the room",
      "Bring a rough plan and photographs taken at breakfast and dusk. We mark door swings, sockets and the path of daylight on a measured survey.",
      "scene-interior-design",
    ],
    [
      "Compose",
      "A walk through the layout",
      "We tape the outline of each piece onto the floor. Can you still open the terrace door when someone is sitting by the window?",
      "room0",
    ],
    [
      "Finish",
      "The final walkthrough",
      "With the lights on, we check each handle, hinge and edge. A room-by-room list records what still needs attention.",
      "room3",
    ],
  ];
  return (
    <section className="atelier wrap">
      <figure>
        <Pic key={i} src={phases[i][3]} alt={phases[i][1]} />
      </figure>
      <div>
        <h2>How a room takes shape</h2>
        <div className="phaseStrip">
          {phases.map(([name], n) => (
            <button key={name} onClick={() => set(n)} aria-pressed={n === i}>
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{phases[i][1]}</h3>
          <p>{phases[i][2]}</p>
        </div>
        <a
          className="studioLink"
          href={root + (studio ? "/services" : "/studio")}
        >
          {studio ? "Design services" : "Inside the studio"}
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

function Layers({ i }: { i: number }) {
  const [split, set] = useState(62);
  return (
    <section className="drawingDesk wrap">
      <div className="editionTitle">
        <h2>Sketch to finish</h2>
        <p>Drag to compare the two views.</p>
      </div>
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter id="atelier-lines" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feGaussianBlur stdDeviation="1.25" />
            <feConvolveMatrix
              order="3"
              kernelMatrix="0 -1 0 -1 4 -1 0 -1 0"
              divisor="0.1"
              preserveAlpha="true"
            />
            <feComponentTransfer>
              <feFuncR type="linear" slope="-0.83" intercept=".94" />
              <feFuncG type="linear" slope="-0.83" intercept=".92" />
              <feFuncB type="linear" slope="-0.8" intercept=".86" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div
        className="roomReveal"
        style={{ "--split": split + "%" } as CSSProperties}
      >
        <Photo i={i} />
        <div>
          <Photo i={i} decorative />
        </div>
        <span>
          <MoveHorizontal />
        </span>
        <input
          type="range"
          aria-label="Sketch coverage"
          min="0"
          max="100"
          value={split}
          onChange={(e) => set(+e.target.value)}
        />
      </div>
    </section>
  );
}

function Study({ i = 0, process = false }: { i?: number; process?: boolean }) {
  return (
    <section className="wrap duo roomStudy">
      <div className="stack">
        <h2>Read the floor plan</h2>
        <p>
          Trace the walk from the kitchen to the bedroom in this sample
          apartment. A low partition leaves the line of sight to the windows
          open.
        </p>
        <a
          className="studioLink"
          href={root + (process ? "/projects" : "/process")}
        >
          {process ? "See the projects" : "Design process"}
          <ArrowUpRight />
        </a>
      </div>
      <Model subject="apartment">
        <Plan variant={i} />
      </Model>
    </section>
  );
}
function Services() {
  return (
    <section className="wrap studioFees">
      <div className="editionTitle">
        <h2>Design services</h2>
        <p>Design fees exclude furniture, materials and building work.</p>
      </div>
      {config.plans.map(([title, desc, cost], i) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{desc}</p>
          <strong>{cost}</strong>
          <Ask g={g} item={g.options[i]} label="Enquire" />
        </div>
      ))}
    </section>
  );
}
function Gallery({ i }: { i?: number }) {
  return (
    <section className="wrap samplesGallery">
      <h2>{i === undefined ? "Studio references" : "Palette references"}</h2>
      <Album photos={i === undefined ? g.album : [g.album[i], g.album[3]]} />
    </section>
  );
}
function Project({ i }: { i: number }) {
  const entry = entries[i],
    next = (i + 1) % entries.length;
  return (
    <>
      <section className="roomBrief wrap">
        <div>
          <a href={root + "/projects"} className="studioLink">
            <ArrowLeft />
            All projects
          </a>
          <h2>{entry.desc}</h2>
        </div>
        <div>
          <p>{entry.extra}</p>
          <p>{entry.note}</p>
          <Ask g={g} label="Discuss this room" item={entry.name} />
        </div>
      </section>
      <Layers i={i} />
      <Study i={i} />
      <Gallery i={i} />
      <a className="nextRoom wrap" href={project(next)}>
        <span>Next project</span>
        <strong>{entries[next].name}</strong>
        <ArrowRight />
      </a>
    </>
  );
}

function Frontispiece({
  section,
  detail,
}: {
  section: keyof typeof pages;
  detail?: number;
}) {
  const entry = detail === undefined ? null : entries[detail];
  const [title, copy] = pages[section] ?? [];
  const image =
    detail ??
    { studio: 0, projects: 1, services: 2, process: 1, contact: 0 }[section];
  return (
    <section className="interiorChapter">
      <Photo i={image} eager />
      <div>
        <h1>{entry?.name ?? title}</h1>
        <p>
          {entry
            ? entry.price +
              " of " +
              ["living space", "kitchen space", "bedroom space"][image]
            : copy}
        </p>
      </div>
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
          <Walkthrough />
        ) : (
          <Frontispiece
            section={section as keyof typeof pages}
            detail={detail}
          />
        )
      }
    >
      {detail !== undefined ? (
        <Project i={detail} />
      ) : home ? (
        <>
          <RoomIndex />
          <Materials />
          <StudioNotes />
          <Study />
          <Services />
          <Questions g={g} />
        </>
      ) : section === "projects" ? (
        <>
          <RoomIndex full />
          <Gallery />
          <Services />
        </>
      ) : section === "services" ? (
        <>
          <Services />
          <StudioNotes />
          <Questions g={g} />
        </>
      ) : section === "studio" ? (
        <>
          <section className="studioStory wrap">
            <h2>We start with the furniture you already own.</h2>
            <div>
              <p>
                The armchair you read in. The table that fits everyone on a
                Sunday. We measure those pieces first, then draw the storage,
                lighting and circulation around them.
              </p>
              <p>{config.stories.studio}</p>
            </div>
          </section>
          <StudioNotes studio />
          <Gallery />
          <Questions g={g} />
        </>
      ) : section === "process" ? (
        <>
          <StudioNotes />
          <Study process />
          <Materials />
          <Services />
        </>
      ) : null}
    </Shell>
  );
}

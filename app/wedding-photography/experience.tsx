"use client";
import {
  Grid2X2,
  Maximize2,
  Pause,
  Play,
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Album, Notes, Questions, Feature, Shell, Ask } from "@/studio/site";
import { Pic, Picks, Modal } from "@/studio/ui";

import { type Edition } from "@/studio/edition";
import { type Props } from "@/studio/site";
import { pages } from "./sections";
import { entries, config } from "./data";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/fraunces/full.css";
import "./brand.css";
import "./invitation.css";
import { WeddingAlbum } from "./album";
import "./album.css";
import "./cinema.css";
import "./chapters.css";
const g = { ...config, items: entries, pages } as unknown as Edition;
const cuts = [
  ["vow0", "vow2", "veil", "vow3"],
  ["sun3", "sun1", "sun2", "sun0"],
  ["two2", "two1", "two0", "two3"],
];
function Reel({ cover = false }: { cover?: boolean }) {
  const Heading = cover ? "h1" : "h2";
  const [n, set] = useState(0);
  const [frame, seek] = useState(0);
  const [playing, play] = useState(false);
  const [open, expand] = useState(false);
  const film = cuts[n];
  const elapsed = useRef(0);
  const started = useRef(0);
  const [finished, finish] = useState(false);
  function jump(i: number) {
    elapsed.current = 0;
    finish(false);
    seek(i);
  }
  const names = [
    ["With her sisters", "A promise", "The procession", "The first dance"],
    ["Bowls of turmeric", "Henna", "Falling petals", "In bloom"],
    ["A run at sunset", "The rings", "A moment together", "Under the stars"],
  ][n];
  useEffect(() => {
    if (!playing) return;
    started.current = performance.now();
    const timer = window.setTimeout(
      () => {
        elapsed.current = 0;
        if (frame === film.length - 1) {
          finish(true);
          play(false);
        } else seek(frame + 1);
      },
      Math.max(0, 3800 - elapsed.current),
    );
    return () => window.clearTimeout(timer);
  }, [frame, playing, film, n]);
  function move(by: number) {
    jump((frame + by + film.length) % film.length);
  }
  return (
    <section
      className="filmStudy"
      id="projection"
      aria-label="Wedding photo films"
    >
      <div className="wsScreen">
        <figure key={film[frame]} data-playing={playing}>
          <Pic
            src={film[frame]}
            hero={cover}
            sizes="100vw"
            alt={names[frame]}
          />
        </figure>
        <div className="wsDirector">
          <small>Photo films　 /　 0{n + 1}</small>
          <Heading>
            {["After the vows.", "A little sunshine.", "The blue hour."][n]}
          </Heading>
          <p>
            {
              [
                "From a quiet dressing room to the first burst of music on the dance floor.",
                "Fresh henna, a handful of petals and a family trying to keep a straight face.",
                "Wide landscapes give way to close portraits as the sun disappears.",
              ][n]
            }
          </p>
          <Picks
            items={["Dusk", "Yellow", "Coast"]}
            label="Film treatment"
            value={n}
            change={(i) => {
              set(i);
              jump(0);
              play(false);
            }}
          />
        </div>
        <div className="wsTransport">
          <button
            className="wsToggle"
            onClick={() => {
              if (finished) jump(0);
              else if (playing)
                elapsed.current += performance.now() - started.current;
              play(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
            {playing ? "Pause" : "Play stills"}
          </button>
          <div className="wsTrack">
            {film.map((src, i) => (
              <button
                key={src}
                aria-label={"Frame " + (i + 1) + ", " + names[i]}
                aria-current={i === frame ? "step" : undefined}
                data-past={i < frame}
                data-rolling={i === frame && playing}
                data-paused={i === frame && !playing && !finished}
                onClick={() => {
                  jump(i);
                  play(false);
                }}
              />
            ))}
          </div>
          <span>0{frame + 1} / 04</span>
          <button
            aria-label="Enlarge frame"
            onClick={() => {
              if (playing)
                elapsed.current += performance.now() - started.current;
              play(false);
              expand(true);
            }}
          >
            <Maximize2 />
          </button>
        </div>
      </div>
      {cover && (
        <div className="wsFilmStrip">
          {film.map((src, i) => (
            <button
              key={src}
              aria-label={"Jump to " + names[i]}
              aria-pressed={frame === i}
              onClick={() => {
                jump(i);
                play(false);
              }}
            >
              <Pic src={src} alt="" sizes="25vw" />
              <span>
                0{i + 1}　 {names[i]}
              </span>
            </button>
          ))}
        </div>
      )}
      {open && (
        <Modal
          title={names[frame]}
          close={() => expand(false)}
          keys={(key) => {
            if (key === "ArrowLeft") move(-1);
            if (key === "ArrowRight") move(1);
          }}
        >
          <div className="lightbox">
            <Pic src={film[frame]} alt={names[frame]} hero sizes="92vw" />
            <div className="row">
              <button
                className="outline"
                aria-label="Previous still"
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </button>
              <span>{frame + 1} / 4</span>
              <button
                className="outline"
                aria-label="Next still"
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
const root = "/" + g.id;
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
function Crest() {
  return (
    <svg
      viewBox="0 0 176 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="wreath"
    >
      <g id="ws-bough">
        <path d="M4 40Q36 62 74 44M15 46Q7 45 3 37Q10 37 15 46M26 50Q16 40 19 30Q27 35 26 50M33 51Q21 62 12 56Q19 49 33 51M48 51Q36 49 32 40Q43 39 48 51M58 49Q50 61 36 61Q40 51 58 49M66 47Q55 46 52 36Q63 38 66 47" />
        <path d="M31 51Q41 49 44 28M43 34Q37 32 37 26Q42 26 43 34M44 29Q48 22 51 25Q49 30 44 29" />
        <circle cx="44" cy="24" r="2" />
      </g>
      <use href="#ws-bough" transform="translate(176) scale(-1 1)" />
      <circle cx="79" cy="36" r="17" />
      <circle cx="97" cy="36" r="17" />
      <circle cx="79" cy="36" r="14.5" />
      <circle cx="97" cy="36" r="14.5" />
      <path
        d="m88 1 2.5 9L97 12l-6.5 2.5L88 22l-2.5-7.5L79 12l6.5-2Z"
        fill="currentColor"
      />
      <path d="m72 6 4 5m28-5-4 5m-12 45 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" />
    </svg>
  );
}

function Enquire() {
  return (
    <a href={root + "/contact"} className="btn" data-main="">
      Enquire <ArrowUpRight size={21} />
    </a>
  );
}
const frames = [
  ["vows0", "In crimson.", "Newlyweds under a scarlet veil", 0],
  ["sun0", "In bloom.", "A bride laughing beneath a shower of marigolds", 1],
  ["two2", "Low tide.", "Two silhouettes on a beach at sunset", 2],
  ["vow3", "After dark.", "Newlyweds dancing beneath strings of lights", 0],
  ["sun2", "Petal rain.", "Marigolds falling around the groom", 1],
  ["veil", "The walk.", "A long red veil catches the sun in the courtyard", 0],
  ["two0", "Salt air.", "A black and white portrait by the sea", 2],
] as const;

function Cover() {
  const [n, setFrame] = useState(0);
  const [src, title, alt, story] = frames[n];
  const drag = useRef<number | null>(null);
  const cancelled = useRef(false);
  const link = root + "/stories/" + entries[story].slug;
  function step(by: number) {
    setFrame((i) => (i + by + frames.length) % frames.length);
  }
  return (
    <WeddingAlbum selection={{ photo: src, alt, story, title }}>
      <section
        className="wsCinema"
        aria-label="Featured stories"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            step(e.key === "ArrowLeft" ? -1 : 1);
            if ((e.target as HTMLElement).closest(".wsFan")) {
              const fan = e.currentTarget;
              requestAnimationFrame(() =>
                fan
                  .querySelector<HTMLElement>('[data-place="0"]')
                  ?.focus({ preventScroll: true }),
              );
            }
          }
        }}
      >
        <div className="skytype">
          <small>Wedding photography &amp; film</small>
          <h1>
            Wedding <em>Stories</em>
          </h1>
        </div>
        <div
          className="wsFan"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            cancelled.current = false;
            drag.current = e.clientX;
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!e.isPrimary) return;
            if (drag.current !== null) {
              const dx = e.clientX - drag.current;
              if (Math.abs(dx) > 7) cancelled.current = true;
              e.currentTarget.style.setProperty(
                "--drag",
                Math.max(-125, Math.min(125, dx * 0.64)) + "px",
              );
            } else if (e.pointerType === "mouse") {
              e.currentTarget.style.setProperty(
                "--lean",
                (e.clientX / innerWidth - 0.5) * -10 + "deg",
              );
            }
          }}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--lean")}
          onPointerUp={(e) => {
            if (drag.current === null || !e.isPrimary) return;
            const dx = e.clientX - drag.current;
            if (Math.abs(dx) > 30) step(dx < 0 ? 1 : -1);
            drag.current = null;
            e.currentTarget.style.removeProperty("--drag");
          }}
          onPointerCancel={(e) => {
            drag.current = null;
            e.currentTarget.style.removeProperty("--drag");
          }}
        >
          {frames.map(([photo, name, description], i) => {
            const half = Math.floor(frames.length / 2);
            const pos = ((i - n + frames.length + half) % frames.length) - half;
            return (
              <a
                href={root + "/stories/" + entries[frames[i][3]].slug}
                key={photo}
                className="wsNegative"
                data-place={pos}
                draggable={false}
                aria-label={pos === 0 ? "Read " + name : "Show " + name}
                aria-hidden={Math.abs(pos) === 3}
                tabIndex={pos === 0 ? 0 : -1}
                onClick={(e) => {
                  if (e.detail && cancelled.current) {
                    e.preventDefault();
                    cancelled.current = false;
                    return;
                  }
                  if (pos) {
                    e.preventDefault();
                    step(pos);
                  }
                }}
              >
                <Pic
                  src={photo}
                  alt={description}
                  hero={Math.abs(pos) <= 1}
                  sizes="(max-width:760px) 680px, 52vw"
                />
              </a>
            );
          })}
        </div>
        <div className="wsRail">
          <div className="wsSteps">
            <button aria-label="Previous story" onClick={() => step(-1)}>
              <ArrowLeft size={20} />
            </button>
            <button aria-label="Next story" onClick={() => step(1)}>
              <ArrowRight size={20} />
            </button>
            <a href={link} aria-live="polite">
              <span>0{n + 1} / 07</span>
              <i>{title}</i>
              <ArrowUpRight size={16} />
            </a>
          </div>
          <a
            className="openFolio"
            href="#album"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("album")?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            <ArrowDown size={19} />
            <span>Scroll into the album</span>
            <span>Open the album</span>
          </a>
          <a className="wsPlay" href="#projection">
            <Play size={15} fill="currentColor" />
            View photo films
          </a>
        </div>
      </section>
    </WeddingAlbum>
  );
}
const prints = [
  "vow1",
  "vow0",
  "vow2",
  "vow3",
  "sun0",
  "sun1",
  "sun2",
  "sun3",
  "two0",
  "two1",
  "two2",
  "two3",
];
function Carousel() {
  const [position, move] = useState(0);
  const [expanded, expand] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  const current = ((position % prints.length) + prints.length) % prints.length;
  const description = captions[Math.floor(current / 4)][current % 4];
  const story = entries[Math.floor(current / 4)];
  function advance(step: number) {
    move((n) => n + step);
  }
  return (
    <section className="printShow" aria-label="Selected photographs">
      <div className="showTitle">
        <small>Selected photographs</small>
        <h2>Through our lens.</h2>
      </div>
      <div
        className="albumWheel"
        role="button"
        aria-label={
          "Enlarge " +
          description +
          ". Use the left and right arrow keys to turn the gallery."
        }
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            expand(true);
          }
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            advance(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (start.current !== null && e.isPrimary)
            setDrag(
              (start.current - e.clientX) /
                (e.currentTarget.clientWidth *
                  (e.currentTarget.clientWidth < 760 ? 0.56 : 0.24)),
            );
        }}
        onPointerUp={(e) => {
          if (start.current === null || !e.isPrimary) return;
          const shift =
            e.clientX -
            e.currentTarget.getBoundingClientRect().left -
            e.currentTarget.clientWidth / 2;
          const width = e.currentTarget.clientWidth;
          const fraction = width <= 760 ? 0.59 : 0.215;
          const distance = (start.current - e.clientX) / (width * fraction);
          if (Math.abs(distance) > 0.16)
            advance(
              Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance))),
            );
          else if (Math.abs(shift) < width * fraction * 0.5) expand(true);
          else advance(Math.round(shift / (width * fraction)));
          start.current = null;
          setDrag(0);
        }}
        onLostPointerCapture={() => {
          start.current = null;
          setDrag(0);
        }}
      >
        <div
          className="printRotor"
          data-moving={drag !== 0}
          style={{
            transform:
              "translateZ(calc(var(--orbit) * .65)) rotateY(" +
              (position + drag) * 30 +
              "deg)",
          }}
        >
          {prints.map((src, i) => (
            <figure
              key={src}
              aria-hidden={current !== i}
              style={{
                transform:
                  "rotateY(" +
                  -i * 30 +
                  "deg) translateZ(calc(-1 * var(--orbit)))",
              }}
            >
              <Pic
                src={src}
                sizes="(max-width:760px) 67vw, 30vw"
                alt={captions[Math.floor(i / 4)][i % 4]}
              />
            </figure>
          ))}
        </div>
      </div>
      {expanded && (
        <Modal
          title={description}
          close={() => expand(false)}
          keys={(key) => {
            if (key === "ArrowLeft") advance(-1);
            if (key === "ArrowRight") advance(1);
          }}
        >
          <div className="lightbox">
            <Pic src={prints[current]} alt={description} hero sizes="92vw" />
            <div className="row">
              <button
                className="outline"
                aria-label="Previous print"
                onClick={() => advance(-1)}
              >
                <ArrowLeft />
              </button>
              <span aria-live="polite">
                {current + 1} / {prints.length}
              </span>
              <button
                className="outline"
                aria-label="Next print"
                onClick={() => advance(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </Modal>
      )}
      <div className="rollSteps">
        <button onClick={() => advance(-1)} aria-label="Previous photograph">
          <ArrowLeft />
        </button>
        <a href={root + "/stories/" + story.slug} aria-live="polite">
          <small>{String(current + 1).padStart(2, "0")} / 12</small>
          {story.name} <ArrowUpRight size={17} />
        </a>
        <button onClick={() => advance(1)} aria-label="Next photograph">
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}

function Coverage() {
  const [n, choose] = useState(1);
  return (
    <section className="vowsRates wrap">
      <div className="stack">
        <small>Photography &amp; film</small>
        <h2>Choose your coverage.</h2>
        <div>
          {config.plans.map(([title, line, price], i) => (
            <div className="rateLine" key={title}>
              <button
                aria-expanded={n === i}
                onClick={() => choose(n === i ? -1 : i)}
              >
                {title}
                <b>{price}</b>
                <span aria-hidden>{n === i ? "−" : "+"}</span>
              </button>
              {n === i && <p>{line}</p>}
            </div>
          ))}
        </div>
        {n >= 0 ? (
          <Ask g={g} item={config.options[n]} label="Ask about this package" />
        ) : (
          <Enquire />
        )}
      </div>
      <figure>
        <Pic
          key={n}
          src={["two3", "veil", "vow3"][n] ?? "veil"}
          alt={
            [
              "Portrait under the stars",
              "The wedding veil in the breeze",
              "Dancing under the lights",
            ][n] ?? "The wedding veil in the breeze"
          }
        />
        <figcaption>
          {n === 2
            ? "Your stills arrive in four to six weeks and your highlight film in eight to ten weeks."
            : "First previews within seven days. Your edited gallery follows in four to six weeks."}
        </figcaption>
      </figure>
    </section>
  );
}
function Spread({ story }: { story: number }) {
  const item = entries[story];
  const images = [item.img, ...item.photos];
  function print(i: number): [string, string] {
    return [images[i], captions[story][i]];
  }
  return (
    <WeddingAlbum
      pairs={[
        [print(0), print(1)],
        [print(2), print(3)],
      ]}
    />
  );
}
function Archive({ omit }: { omit?: number }) {
  return (
    <section
      id="essays"
      className={"archive wrap " + (omit === undefined ? "" : "related")}
    >
      <h2>{omit === undefined ? "Wedding stories" : "More stories"}</h2>
      {entries.map((item, i) =>
        i === omit ? null : (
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
        ),
      )}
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
function ContactPrints() {
  const [frame, select] = useState(1);
  const frames = [
    [
      "vow2",
      "Hands",
      "A close frame keeps the exchange of rings at the centre.",
    ],
    [
      "sun1",
      "Henna",
      "Still hands, saffron sleeves and a little pause before the next ritual.",
    ],
    [
      "two3",
      "After dark",
      "A last portrait under the night sky, away from the lights.",
    ],
  ];
  return (
    <section className="printRoom wrap">
      <div className="contactSheet">
        {frames.map(([src, name], i) => (
          <button
            key={name}
            aria-label={"Inspect print " + name}
            aria-pressed={frame === i}
            onClick={() => select(i)}
          >
            <Pic src={src} alt={name} sizes="(max-width:700px) 58vw, 30vw" />
            <b>№ 0{i + 1}</b>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <small>Print notes / 0{frame + 1}</small>
        <h2>{frames[frame][1]}</h2>
        <p>{frames[frame][2]}</p>
        <a className="lineLink" href={root + "/stories/" + entries[frame].slug}>
          See the story ↗
        </a>
      </div>
    </section>
  );
}
function Chapter({ section }: { section: string }) {
  const [label, copy, photo] = g.pages[section];
  if (section === "services") return <ServiceIndex />;
  if (section === "packages")
    return (
      <section className="collectionHead">
        <Pic src="two0" hero alt="Two people by the sea" sizes="24vw" />
        <Pic
          src="vow3"
          hero
          alt="Dancing together under the lights"
          sizes="24vw"
        />
        <Crest />
        <small>{label}</small>
        <h1>The collections.</h1>
        <p>{copy}</p>
      </section>
    );

  if (section === "films") return <Reel cover />;
  if (section === "stories")
    return (
      <section className="screenHead">
        <Pic
          src="vow3"
          alt="Newlyweds dancing beneath strings of lights"
          hero
          sizes="100vw"
        />
        <div>
          <small>Photographic essays</small>
          <h1>A day in frames.</h1>
          <p>{copy}</p>
          <a className="lineLink" href="#essays">
            Browse stories <ArrowDown size={18} />
          </a>
        </div>
      </section>
    );
  if (section === "portfolio")
    return (
      <section className="indexHead">
        <div>
          <small>Selected stills</small>
          <h1>The photographs.</h1>
        </div>
        <p>
          Filter by occasion or open a print to explore the collection at full
          size.
        </p>
      </section>
    );
  if (section === "contact")
    return (
      <section className="letterHead">
        <div>
          <Crest />
          <small>Enquiries</small>
          <h1>Tell us your story.</h1>
          <p>
            Choose a date and the parts of the day you want to remember. Preview
            a sample enquiry below.
          </p>
        </div>
        <Pic src={photo} alt="Burgundy flowers at the wedding ceremony" hero />
      </section>
    );
  return (
    <section className="wsStudio">
      <figure>
        <Pic
          src={photo}
          alt="Photographer following the ceremony from the aisle"
          hero
        />
        <Pic src="vow0" alt="A bride laughs with her sisters" />
      </figure>
      <div>
        <small>The studio</small>
        <h1>
          Two points <em>of view.</em>
        </h1>
        <p>
          One of us follows the couple. The other watches the front row. That
          way, the album holds both the vows and the glance between your
          parents.
        </p>
        <a href={root + "/portfolio"} className="lineLink">
          View our photographs <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
function ServiceIndex() {
  const [n, select] = useState(0);
  const details = [
    [
      "vow0",
      "A bride and her sisters",
      "The photographs arrive in a private gallery with high-resolution downloads.",
    ],
    [
      "two0",
      "Black and white portrait by the sea",
      "Bring a second outfit. We’ll find a quiet stretch of light for the last few frames.",
    ],
    [
      "vow3",
      "The couple dancing beneath the lights",
      "We weave your recorded ceremony and speeches into the highlight film.",
    ],
  ][n];
  return (
    <section className="serviceEdit">
      <div>
        <small>Services</small>
        <h1>Behind the camera.</h1>
        {offerings.map(([title, text], i) => (
          <div key={title} className="rateLine">
            <button aria-expanded={n === i} onClick={() => select(i)}>
              <small>0{i + 1}</small>
              {title}
              <ArrowUpRight size={19} />
            </button>
            {n === i && <p>{text}</p>}
          </div>
        ))}
        <a className="lineLink" href={root + "/packages"}>
          Compare coverage <ArrowUpRight size={16} />
        </a>
      </div>
      <figure aria-live="polite">
        <Pic hero key={details[0]} src={details[0]} alt={details[1]} />
        <figcaption>{details[2]}</figcaption>
      </figure>
    </section>
  );
}
function Delivery() {
  return (
    <section className="wsTimeline wrap">
      <div>
        <small>Delivery guide</small>
        <h2>After the day</h2>
        <p>
          For printed albums, you choose the photographs and approve each spread
          before it goes to press.
        </p>
      </div>
      <ol>
        {[
          ["Week 1", "Preview photographs"],
          ["Weeks 4–6", "Your private gallery and full-resolution downloads"],
          ["Weeks 8–10", "Highlight film with combined coverage"],
        ].map(([when, what]) => (
          <li key={when}>
            <small>{when}</small>
            {what}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Page({ section = "", detail = -1 }: Props) {
  const item = entries[detail];
  const [compact, setCompact] = useState(false);
  const portrait = (
    <Feature
      kicker="The studio"
      title="Two points of view."
      image="scene-wedding-photography"
      copy="While one of us waits for the pair at the end of the aisle, the other watches the front row. The glance between parents belongs in the album too."
      href={root + "/services"}
      label="How we work"
    />
  );
  return (
    <Shell
      g={g}
      section={section}
      detail={!!item}
      opening={section && !item ? <Chapter section={section} /> : undefined}
    >
      {item ? (
        <>
          <section className="storyFrame" data-story={detail}>
            <Pic src={item.img} alt={item.desc} hero />
            <div className="stack">
              <small>
                STORY 0{detail + 1}　/　{item.price}
              </small>
              <h1>{item.name}</h1>
              <p className="lead">{item.extra}</p>
              <a className="lineLink" href={root + "/stories"}>
                All stories <ArrowUpRight size={18} />
              </a>
            </div>
          </section>
          <Spread story={detail} />
          <section className="wrap stack wsStoryGallery">
            <small>Selected stills　/　{item.name}</small>
            <h2>Open the photographs</h2>
            <Album
              photos={[item.img, ...item.photos].map((key, i) => [
                key,
                captions[detail][i],
              ])}
            />
            <Ask g={g} item={item.price} label="Ask about this coverage" />
          </section>
          <Archive omit={detail} />
        </>
      ) : !section ? (
        <>
          <Cover />
          {portrait}
          <Carousel />
          <Reel />
          <Coverage />
          <Questions g={g} />
        </>
      ) : section === "portfolio" ? (
        <section className="wrap stack wsPortfolio" data-compact={compact}>
          <div className="wsView">
            <h2>Browse by occasion</h2>
            <button aria-pressed={compact} onClick={() => setCompact(!compact)}>
              <Grid2X2 size={18} />
              Contact sheet
            </button>
          </div>
          <Album photos={g.album} filter />
        </section>
      ) : section === "stories" ? (
        <>
          <Archive />
          <Spread story={0} />
          <ContactPrints />
        </>
      ) : section === "films" ? (
        <>
          <ContactPrints />
          <Coverage />
        </>
      ) : section === "packages" ? (
        <>
          <Coverage />
          <Delivery />
          <Questions g={g} />
        </>
      ) : section === "services" ? (
        <>
          <Carousel />
          <Reel />
          <Delivery />
        </>
      ) : section === "about" ? (
        <>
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

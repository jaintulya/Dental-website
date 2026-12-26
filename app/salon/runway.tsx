"use client";
/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages -- campaign art and static document navigation */
import fallback from "./fallback.json";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  ArrowUpRight,
  Scissors,
  Paintbrush,
  Flower2,
  Sparkles,
  ArrowDownCircle,
} from "lucide-react";
import { Ask } from "@/studio/site";
import type { Edition } from "@/studio/edition";
const looks = [
  [
    "layers",
    "Textured Layers",
    "Airy layers and a soft, tousled finish that moves with you.",
  ],
  [
    "bangs",
    "Curtain Bangs",
    "A soft part and sweeping fringe to frame your cheekbones.",
  ],
  [
    "bob",
    "Sleek Bob",
    "A sharp jawline cut with a mirror shine and precise fringe.",
  ],
];
const studio = [
  [
    "Cut & styling",
    "Shape, length and finish.",
    "Bring your everyday parting to the mirror. We check the length dry, then finish with a brush lesson.",
    "From ₹1,400",
    Scissors,
  ],
  [
    "Colour & care",
    "Tone, gloss and repair.",
    "Choose a root refresh, a clear gloss or a conditioning treatment. We discuss previous colour and the finish before mixing.",
    "From ₹500",
    Paintbrush,
  ],
  [
    "Skin & facial",
    "Cleansing and hydration.",
    "A gentle cleanse, warm towels and a hydrating mask. Tell the beauty specialist about any fragrance preferences.",
    "45 min · ₹1,500",
    Flower2,
  ],
  [
    "Nails & grooming",
    "Manicure, brows and more.",
    "Choose a natural buff or polish after filing and cuticle care. Brow shaping and neckline trims can be booked separately.",
    "From ₹500",
    Sparkles,
  ],
] as const;
function scrollToServices(section: HTMLElement) {
  // Account for the remaining scroll distance of the sticky lookbook.
  const runway = section.closest(".runway");
  const y = runway
    ? runway.getBoundingClientRect().top +
      runway.lastElementChild!.clientHeight +
      runway.querySelector(".lookScene")!.clientHeight
    : section.getBoundingClientRect().top;
  window.scrollBy({ top: y - 100, behavior: "instant" });
}
export function Services({ g }: { g: Edition }) {
  const [pick, set] = useState<number | null>(null);
  return (
    <section className="beauty" id="services" tabIndex={-1}>
      <div className="serviceBand">
        <h2>
          Our <br />
          services
        </h2>
        {studio.map(([title, desc, , , Icon], i) => (
          <button
            key={title}
            aria-expanded={i === pick}
            onClick={(event) => {
              set(pick === i ? null : i);
              const section = event.currentTarget.closest("section")!;
              if (i !== pick) scrollToServices(section);
            }}
          >
            <Icon />
            <b>{title}</b>
            <span>{desc}</span>
          </button>
        ))}
        <a href="/salon/about" aria-label="Inside Élan Salon">
          <img
            src="/art/cp-studio.webp"
            alt="Cobalt styling chairs and illuminated mirrors"
          />
          <ArrowUpRight />
        </a>
      </div>
      {pick !== null && (
        <div key={pick} className="treatmentCopy">
          <h3>{studio[pick][0]}</h3>
          <p>{studio[pick][2]}</p>
          <strong>{studio[pick][3]}</strong>
          <Ask g={g} item={studio[pick][0]} />
        </div>
      )}
    </section>
  );
}
export function Runway({ g }: { g: Edition }) {
  const [active, set] = useState(0),
    track = useRef<HTMLDivElement>(null),
    touch = useRef<[number, number] | null>(null);
  useEffect(() => {
    const root = track.current!;
    let frame = 0;
    function sample() {
      frame = 0;
      const { top, bottom } = root.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const distance = root.lastElementChild!.clientHeight;
      if (distance)
        set(Math.max(0, Math.min(2, Math.round((-top * 2) / distance))));
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(sample);
    }
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  function choose(n: number) {
    const i = (n + 3) % 3;
    set(i);
    const root = track.current!,
      distance = root.lastElementChild!.clientHeight;
    if (distance)
      window.scrollBy({
        top: root.getBoundingClientRect().top + (i * distance) / 2,
        behavior: "instant",
      });
  }
  return (
    <div className="runway" ref={track}>
      <div className="sceneSheet">
        <section
          className="lookScene"
          data-look={active}
          aria-label="Hairstyle lookbook"
          onTouchStart={(e) => {
            touch.current = [e.touches[0].clientX, e.touches[0].clientY];
          }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const [x, y] = touch.current,
              dx = e.changedTouches[0].clientX - x;
            touch.current = null;
            if (
              Math.abs(dx) > 45 &&
              Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y) * 1.5
            )
              choose(active + (dx < 0 ? 1 : -1));
          }}
          onKeyDown={(e) => {
            if (
              ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
                e.key,
              )
            ) {
              e.preventDefault();
              choose(active + (/Up|Left/.test(e.key) ? -1 : 1));
            }
          }}
        >
          {looks.map(([file, name], i) => (
            <img
              key={file}
              className="fashion"
              style={{ backgroundImage: fallback[i] }}
              aria-hidden={active !== i}
              alt={name + " on the Élan model"}
              src={"/art/cp-" + file + "1520.webp"}
              srcSet={[960, 1520, 1960]
                .map((w) => "/art/cp-" + file + w + ".webp " + w + "w")
                .join(", ")}
              sizes="(max-width:700px) 240vw,100vw"
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
            />
          ))}
          <div className="lookCopy">
            <small>Hair　/　Beauty　/　Skin　/　Nails</small>
            <h1>
              Style
              <br />
              Care
              <img
                alt="Transform."
                width="840"
                height="270"
                src="/art/cp-script840.webp"
              />
            </h1>
            <p aria-live="polite">
              <span key={active}>{looks[active][2]}</span>
            </p>
            <div className="row">
              <a className="btn" href="/salon/contact">
                Book appointment ↗
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  const root = track.current;
                  if (root) {
                    e.preventDefault();
                    const target =
                      root.querySelector<HTMLElement>("#services")!;
                    target.focus({ preventScroll: true });
                    requestAnimationFrame(() => {
                      if (root.isConnected) scrollToServices(target);
                    });
                  }
                }}
              >
                <ArrowDownCircle />
                Services
              </a>
            </div>
          </div>
          <div className="rack" role="group" aria-label="Choose a hairstyle">
            {looks.map(([file, title], i) => (
              <button
                key={file}
                data-place={((i - active + 4) % 3) - 1}
                aria-pressed={i === active}
                onClick={() => choose(i)}
              >
                <img
                  src={"/art/cp-" + file + "960.webp"}
                  style={{
                    backgroundImage: fallback[i],
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  alt=""
                />
                <span>{title}</span>
                <ArrowUpRight />
              </button>
            ))}
          </div>
          <div className="stepper">
            <button
              aria-label="Previous hairstyle"
              onClick={() => choose(active - 1)}
            >
              <ArrowUp />
            </button>
            {looks.map(([file], i) => (
              <i key={file} data-lit={i === active} />
            ))}
            <button
              aria-label="Next hairstyle"
              onClick={() => choose(active + 1)}
            >
              <ArrowDown />
            </button>
          </div>
        </section>
        <Services g={g} />
      </div>
      <div className="sceneDistance" />
    </div>
  );
}

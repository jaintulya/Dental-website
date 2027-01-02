import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Pic } from "@/studio/ui";
import { entries } from "./data";

type Print = [string, string];
type Pair = [Print, Print];
const collection: Pair[] = [
  [
    ["sun1", "Henna in the morning light"],
    ["sun2", "A shower of marigolds"],
  ],
  [
    ["vow0", "A laugh with her sisters"],
    ["vow1", "Under the canopy"],
  ],
  [
    ["vow2", "A promise"],
    ["vows0", "The first quiet moment"],
  ],
  [
    ["two1", "The rings"],
    ["two3", "One last photograph"],
  ],
];
const scenes = [
  ["Yellow morning", "Turmeric on her cheeks. Flowers everywhere.", 1],
  ["The canopy", "For a moment, only her sisters see the veil.", 0],
  ["In crimson", "The ceremony ends. They finally get a minute together.", 0],
  ["Salt air", "Bare feet at sunset, a portrait under the stars.", 2],
] as const;

function Leaf({
  print,
  number,
  visible,
}: {
  print: Print;
  number: number;
  visible: boolean;
}) {
  return (
    <figure className={"folioPrint print" + number} aria-hidden={!visible}>
      <Pic src={print[0]} alt={print[1]} sizes="(max-width:760px) 52vw, 42vw" />
      <figcaption>
        <span>{print[1]}</span>
        <i>0{number}</i>
      </figcaption>
    </figure>
  );
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

type Selection = { photo: string; alt: string; story: number; title: string };
export function WeddingAlbum({
  pairs: excerpt,
  selection,
  children,
}: {
  pairs?: Pair[];
  selection?: Selection;
  children?: React.ReactNode;
}) {
  const first = selection?.story ?? 0;
  const chapters = [
    [2, 1, 0, 3],
    [0, 1, 2, 3],
    [3, 0, 1, 2],
  ][first];
  const pairs =
    excerpt ??
    chapters.map((chapter, i): Pair => {
      if (i !== 0 || !selection) return collection[chapter];
      return [collection[chapter][0], [selection.photo, selection.alt]];
    });
  const host = useRef<HTMLElement>(null);
  const slides = pairs.length - 1;
  const [index, show] = useState(0);

  const full = !!selection;

  const [chapterTitle, copy, entry] = scenes[chapters[index]];
  const title =
    index === 0 && selection
      ? selection.title.replace(/\.$/, "")
      : chapterTitle;
  const story = index === 0 && selection ? entries[entry].desc : copy;
  useEffect(() => {
    if (!full) return;
    const el = host.current!;
    const binding = el.querySelector<HTMLElement>(".binding")!;
    const sheets = Array.from(el.querySelectorAll<HTMLElement>(".paperTurn"));
    const pin = el.querySelector<HTMLElement>(".albumPin")!;

    const cover = el.querySelector<HTMLElement>(".wsCinema")!;
    const anchor = el.querySelector<HTMLElement>("#album")!;
    const controls = el.querySelector<HTMLElement>(".folioFoot")!;
    const left = el.querySelector<HTMLElement>(".print1 .pic")!;
    const right = el.querySelector<HTMLElement>(".print2 .pic")!;
    // Measure the actual crops, including the book's responsive margins.
    function align() {
      for (const [key, img] of [
        ["left", left],
        ["right", right],
      ] as const) {
        let x = img.offsetWidth / 2,
          y = img.offsetHeight / 2;
        for (
          let node: HTMLElement | null = img;
          node && node !== pin;
          node = node.offsetParent as HTMLElement | null
        ) {
          x += node.offsetLeft + node.clientLeft;
          y += node.offsetTop + node.clientTop;
        }
        for (const [prop, value] of Object.entries({
          w: img.offsetWidth,
          h: img.offsetHeight,
          x,
          y,
        })) {
          pin.style.setProperty("--" + key + "-" + prop, value + "px");
        }
      }
    }
    const reduced = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 499px)",
    );
    let raf = 0,
      previous = -1;
    function sync() {
      raf = 0;
      if (reduced.matches) {
        pin.removeAttribute("data-folding");
        cover.inert = false;
        controls.inert = false;
        binding.style.removeProperty("--spine-shadow");
        sheets.forEach((sheet) => {
          sheet.style.removeProperty("--turn");
          sheet.style.removeProperty("--page-shadow");
        });
        previous = -1;
        return;
      }
      const rect = el.getBoundingClientRect();

      const height = pin.offsetHeight;
      const intro = anchor.offsetTop;
      const reveal = clamp(-rect.top / Math.max(intro, 1));
      const distance = rect.height - height - intro;
      const progress =
        clamp((-rect.top - intro) / Math.max(distance, 1)) * slides;

      if (progress + reveal === previous) return;
      previous = progress + reveal;
      cover.inert = reveal > 0.26;
      controls.inert = reveal < 0.72;
      const f = clamp(reveal / 0.91);
      const ease = f * f * (3 - 2 * f);
      pin.toggleAttribute("data-folding", reveal > 0);
      pin.style.setProperty("--fold", String(ease));
      pin.style.setProperty("--book", String(clamp((ease - 0.36) * 2)));
      pin.style.setProperty("--fade", String(ease > 0.999 ? 0 : 1));
      pin.style.setProperty("--title", String(1 - clamp(ease * 3.6)));
      pin.style.setProperty("--wing", String(1 - clamp(ease * 1.9)));
      pin.style.setProperty("--dip", String(Math.sin(Math.PI * ease)));

      // Each spread rests flat at either end of the scroll interval.
      const phase = clamp(((progress % 1) - 0.16) / 0.68);
      binding.style.setProperty(
        "--spine-shadow",
        String(0.68 * Math.sin(phase * Math.PI)),
      );
      sheets.forEach((sheet, i) => {
        const t = clamp((progress - i - 0.16) / 0.68);
        const angle = t * t * (3 - 2 * t);
        sheet.style.setProperty("--turn", -180 * angle + "deg");
        sheet.style.setProperty(
          "--page-shadow",
          String(0.32 * Math.sin(Math.PI * angle)),
        );
      });
      show(Math.round(progress));
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(sync);
    }

    align();
    sync();
    const resize = new ResizeObserver(() => {
      align();
      schedule();
    });
    resize.observe(binding);
    resize.observe(left);
    resize.observe(right);
    resize.observe(el);
    resize.observe(pin);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(raf);
    };
  }, [full, slides]);
  function go(next: number) {
    const el = host.current!;
    if (next < 0 || next > slides) return;
    if (!full) {
      show(next);
      return;
    }
    const pin = el.querySelector<HTMLElement>(".albumPin")!;
    const intro = el.querySelector<HTMLElement>("#album")!.offsetTop;
    const range = el.offsetHeight - pin.offsetHeight - intro;
    if (
      matchMedia("(prefers-reduced-motion:reduce), (max-height:499px)")
        .matches ||
      range <= 1
    ) {
      show(next);
      return;
    }
    const top =
      el.getBoundingClientRect().top +
      scrollY +
      intro +
      (range * (next === slides ? slides - 0.06 : next === 0 ? 0.06 : next)) /
        slides;
    window.scrollTo({ top, behavior: "smooth" });
  }
  return (
    <section
      className={full ? "albumScene" : "albumExcerpt"}
      ref={host}
      aria-label="Wedding album"
    >
      <div className="albumPin">
        {children}
        {full && <span className="wsArrival" tabIndex={-1} />}
        {full && (
          <div className="albumHeading">
            <small>Wedding Stories　 /　 Vol. 01</small>
            <h2>The wedding album</h2>
            <span>
              0{index + 1}　/　0{pairs.length}
            </span>
          </div>
        )}
        <div className="binding">
          <div className="baseLeaf verso">
            <Leaf print={pairs[0][0]} number={1} visible={index === 0} />
          </div>
          <div className="baseLeaf recto">
            <Leaf
              print={pairs[slides][1]}
              number={pairs.length * 2}
              visible={index === slides}
            />
          </div>
          {pairs.slice(1).map((pair, i) => (
            <div
              className="paperTurn"
              key={i}
              data-turned={index > i}
              style={{ zIndex: index > i ? i + 1 : slides - i }}
            >
              <div className="paperFace recto">
                <Leaf
                  print={pairs[i][1]}
                  number={i * 2 + 2}
                  visible={index === i}
                />
              </div>
              <div className="paperFace verso">
                <Leaf
                  print={pair[0]}
                  number={i * 2 + 3}
                  visible={index === i + 1}
                />
              </div>
            </div>
          ))}
        </div>
        {full ? (
          <div className="folioFoot">
            <button
              aria-label="Previous spread"
              disabled={index === 0}
              onClick={() => go(index - 1)}
            >
              <ArrowLeft />
            </button>
            <div aria-live="polite">
              <a href={"/wedding-photography/stories/" + entries[entry].slug}>
                {title} <ArrowUpRight size={18} />
              </a>
              <p>{story}</p>
            </div>
            <button
              aria-label="Next spread"
              disabled={index === slides}
              onClick={() => go(index + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        ) : (
          <button className="outline" onClick={() => go(1 - index)}>
            {index ? "← Previous spread" : "Turn the page →"}
          </button>
        )}
      </div>

      {full && <div id="album" aria-hidden="true" />}
    </section>
  );
}

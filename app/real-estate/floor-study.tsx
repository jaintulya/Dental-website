"use client";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, RotateCw, Box, DraftingCompass } from "lucide-react";
import { Scene } from "@/studio/scroll-study";
import { Picks } from "@/studio/ui";
import { entries } from "./data";

function PlanDrawing({ beds }: { beds: number }) {
  const w = 500 + beds * 300;
  return (
    <svg
      className="planDrawing"
      role="img"
      aria-label={
        "Illustrative plan with " +
        beds +
        " bedrooms, kitchen, bath, living room and balcony"
      }
      viewBox={"-10 -10 " + (w + 20) + " 720"}
    >
      <rect
        width={w}
        height="700"
        fill="#f9fbff"
        stroke="currentColor"
        strokeWidth="8"
      />
      <g fill="none" stroke="currentColor" strokeWidth="9">
        <path d="M230 0V190H210 M0 190H140" />
        {Array.from({ length: beds }, (_, j) => (
          <path key={j} d={"M" + (500 + 300 * j) + " 0v109m0 83V580"} />
        ))}
      </g>
      <g stroke="currentColor" fill="#d2e1fd" strokeWidth="3">
        <path d="M250 16H480V70H250Z M35 274H140V524H35Z M424 299H476V472H424Z" />
        <circle cx="255" cy="391" r="58" />
        <circle cx="360" cy="163" r="54" />
        {Array.from({ length: beds }, (_, j) => (
          <g key={j} transform={"translate(" + (500 + j * 300) + ",0)"}>
            <rect x="16" y="16" width="264" height="47" />
            <rect x="62" y="237" width="216" height="187" />
            <path d="M221 237v187M221 330h57" />
          </g>
        ))}
      </g>
      <path
        d={"M0 580H" + w}
        stroke="currentColor"
        strokeDasharray="36 7"
        strokeWidth="5"
      />
      <g
        fill="currentColor"
        fontSize={beds === 3 ? 43 : 36}
        textAnchor="middle"
      >
        <text x="109" y="110">
          Bath
        </text>
        <text x="358" y="260">
          Kitchen
        </text>
        <text x="260" y="530">
          Living
        </text>
        <text x={w / 2} y="650">
          Balcony
        </text>
        {Array.from({ length: beds }, (_, i) => (
          <text key={i} x={650 + 300 * i} y="530">
            Bed {i + 1}
          </text>
        ))}
      </g>
    </svg>
  );
}

function Orbit({ beds }: { beds: number }) {
  const host = useRef<HTMLDivElement>(null);
  const orbit = useRef<ReturnType<
    typeof import("./apartment").makeApartment
  > | null>(null);
  const [active, activate] = useState(false),
    [fallback, fail] = useState(false),
    [ready, show] = useState(false);
  const [flat, setFlat] = useState(false);
  const [angle, setAngle] = useState(0);
  const manual = useRef<number | null>(null);
  const drag = useRef<{ x: number; angle: number; id: number } | null>(null);
  const reset = () => {
    manual.current = null;
    orbit.current?.update(
      Number(
        host.current
          ?.closest<HTMLElement>(".studyPin")
          ?.style.getPropertyValue("--travel") || 0,
      ),
      0,
    );
    setAngle(0);
    activate(false);
    setFlat(true);
  };
  const move = (degrees: number) => {
    const a = Math.max(-90, Math.min(90, degrees));
    manual.current = a;
    setAngle(a);
    orbit.current?.update(0.5, a);
  };
  useEffect(() => {
    const el = host.current!,
      pin = el.closest<HTMLElement>(".studyPin")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false,
      started = false;
    const stop = () => {
      cancelled = true;
      orbit.current?.release();
      orbit.current = null;
      show(false);
      fail(true);
      activate(false);
    };
    const update = () => {
      if (manual.current === null)
        orbit.current?.update(
          Number(pin.style.getPropertyValue("--travel")),
          0,
        );
    };
    const watch = new MutationObserver(update);
    const onMotion = () => {
      if (motion.matches) stop();
    };
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started || cancelled) return;
        started = true;
        visible.disconnect();
        if (motion.matches || (navigator.hardwareConcurrency || 8) < 4) {
          stop();
          return;
        }
        import("./apartment")
          .then(({ makeApartment }) => {
            if (cancelled) return;
            orbit.current = makeApartment(el, beds, stop);
            if (manual.current !== null)
              orbit.current.update(0.5, manual.current);
            else update();
            show(true);
            watch.observe(pin, {
              attributes: true,
              attributeFilter: ["style"],
            });
          })
          .catch(stop);
      },
      { rootMargin: "240px" },
    );
    visible.observe(el);
    motion.addEventListener("change", onMotion);
    return () => {
      cancelled = true;
      visible.disconnect();
      watch.disconnect();
      motion.removeEventListener("change", onMotion);
      orbit.current?.release();
      orbit.current = null;
    };
  }, [beds]);
  return (
    <div className="model residenceModel">
      <div className="floorStage">
        <div
          className="floorCanvas"
          ref={host}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0 || flat || !ready) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { id: e.pointerId, x: e.clientX, angle };
          }}
          onPointerMove={(e) => {
            const start = drag.current;
            if (!start || start.id !== e.pointerId) return;
            const delta = e.clientX - start.x;
            if (!active && Math.abs(delta) < 5) return;
            activate(true);
            move(
              Math.round(
                start.angle + (delta * 180) / e.currentTarget.clientWidth,
              ),
            );
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          role="img"
          aria-hidden={!ready || flat}
          aria-label={
            "Furnished cutaway with " + beds + " bedrooms and a terrace"
          }
        />
        {(!ready || flat) && <PlanDrawing beds={beds} />}
      </div>
      {fallback ? (
        <p role="status">Floor plan view</p>
      ) : active ? (
        <div className="adjust">
          <label>
            Rotate view · {angle}°
            <input
              type="range"
              min="-90"
              max="90"
              value={angle}
              onChange={(e) => move(Number(e.target.value))}
            />
          </label>
          <button aria-label="Left" onClick={() => move(angle - 20)}>
            <RotateCcw size={19} />
          </button>
          <button aria-label="Right" onClick={() => move(angle + 20)}>
            <RotateCw size={19} />
          </button>
          <button onClick={reset}>Show original</button>
        </div>
      ) : (
        <div className="adjust">
          <button
            onClick={() => {
              activate(true);
              setFlat(false);
              move(0);
            }}
          >
            <Box size={18} />
            Explore in 3D
          </button>
          <button onClick={() => setFlat(!flat)} aria-pressed={flat}>
            <DraftingCompass size={18} />
            {flat ? "Scroll view" : "Floor plan"}
          </button>
        </div>
      )}
    </div>
  );
}
export function FloorStudy({ home }: { home?: number }) {
  const [index, change] = useState(0),
    beds = home === undefined ? index + 1 : entries[home].beds;
  return (
    <Scene name="propertyStudy" travel={88}>
      <section className="wrap piPlan">
        <div>
          <h2>{home === undefined ? "Inside the plan" : "The floor plan"}</h2>
          {home === undefined && (
            <Picks
              label="Sample layout"
              items={["One bed", "Two beds", "Three beds"]}
              value={index}
              change={change}
            />
          )}
          <p>
            {
              [
                "A single bedroom sits beside the living room. Both open onto the same long balcony.",
                "The bedrooms share a wall, leaving the kitchen and sitting area together at the other end of the home.",
                "Three rooms line the terrace. The far bedroom makes a quiet study away from the living area.",
              ][beds - 1]
            }
          </p>
          <small>Illustrative {beds}-bedroom layout, not to scale.</small>
        </div>
        <Orbit key={beds} beds={beds} />
      </section>
    </Scene>
  );
}

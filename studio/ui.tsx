"use client";
/* eslint-disable @next/next/no-img-element -- pre-rendered WebP sizes for static hosting */
import { useLayoutEffect, useState, useRef, type ReactNode } from "react";
import posters from "./posters.json";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
  LayoutGrid,
  Menu,
  X,
} from "lucide-react";
import { contact, draft, sites, slugs, type Site } from "./registry";

export function Pic({
  src,
  alt = "",
  hero = false,
  cls = "",
  sizes = "(max-width: 700px) 100vw, 50vw",
}: {
  src: string;
  alt?: string;
  hero?: boolean;
  cls?: string;
  sizes?: string;
}) {
  return (
    <img
      className={"pic " + cls}
      style={
        hero && Object.hasOwn(posters, src)
          ? {
              backgroundImage: posters[src as keyof typeof posters],
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
      width="768"
      height={["dental0", "section", "enamel"].includes(src) ? 768 : 512}
      alt={alt}
      src={"/art/" + src + ".webp"}
      srcSet={
        src.startsWith("scene-")
          ? "/art/" + src + "-sm.webp 400w, /art/" + src + ".webp 504w"
          : src === "section" || src === "enamel"
            ? "/art/" +
              src +
              "-sm.webp " +
              (src === "section" ? 420 : 450) +
              "w, /art/" +
              src +
              ".webp 850w"
            : ["stay0", "party0"].includes(src) && hero
              ? "/art/" +
                src +
                "-sm.webp 400w, /art/" +
                src +
                "-md.webp 724w, /art/" +
                src +
                ".webp 750w"
              : src === "feast"
                ? "/art/feast-sm.webp 450w, /art/feast-md.webp 750w, /art/feast.webp 1440w"
                : src === "veil"
                  ? "/art/veil-sm.webp 450w, /art/veil-md.webp 880w, /art/veil.webp 1672w"
                  : "/art/" +
                    src +
                    "-sm.webp 400w, " +
                    (["supper0", "vows0", "smile0"].includes(src)
                      ? "/art/" + src + "-md.webp 768w, "
                      : "") +
                    "/art/" +
                    src +
                    ".webp " +
                    (["dental0", "smile0", "vows0", "supper0"].includes(src)
                      ? 1200
                      : 750) +
                    "w"
      }
      sizes={sizes}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
export function Modal({
  keys,
  title,
  close,
  children,
}: {
  title: string;
  keys?: (key: string) => void;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current!;
    const opener = document.activeElement;
    d.showModal();
    return () => {
      d.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onKeyDown={(e) => keys?.(e.key)}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        e.currentTarget.close();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="sheet">
        <div className="sheetTop">
          <h2 id="dialog-title">{title}</h2>
          <button className="bare" onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Enquire({
  site,
  label = "Get a Website Like This",
}: {
  site?: Site;
  label?: string;
}) {
  const [open, set] = useState(false),
    [id, choose] = useState<Site>(site || "dentist"),
    [msg, say] = useState("");
  const { message, wa } = draft(id);
  const area = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      say("Draft copied. Nothing was sent.");
    } catch {
      area.current?.focus();
      area.current?.select();
      say("Copy the selected text manually. Nothing was sent.");
    }
  }
  return (
    <>
      <noscript>
        {wa ? (
          <a className="btn" href={wa}>
            Website development · WhatsApp Tulya
          </a>
        ) : (
          <p>{message}</p>
        )}
      </noscript>
      <button
        aria-label={site ? label : undefined}
        aria-describedby={site ? "dock-inspiration" : undefined}
        className={site ? "ask" : "btn discuss"}
        onClick={() => {
          set(true);
          say("");
        }}
      >
        {site ? (
          <span className="dockOffer">
            {label}
            <span id="dock-inspiration">Current design · {sites[site][1]}</span>
          </span>
        ) : (
          label
        )}
        <ArrowUpRight size={site ? 22 : 17} />
      </button>
      {open && (
        <Modal title="Website development" close={() => set(false)}>
          <p>
            Enquiry for {contact.name}, Full Stack Developer. Only you can send
            this draft.
          </p>
          {!site && (
            <Select
              label="Your industry"
              value={id}
              options={slugs}
              display={(x) => sites[x as Site][0]}
              change={(x) => {
                choose(x as Site);
                say("");
              }}
            />
          )}
          <textarea
            rows={6}
            aria-label="Enquiry draft"
            readOnly
            ref={area}
            value={message}
          />
          <div className="row">
            {wa && (
              <a
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
                href={wa}
              >
                WhatsApp Tulya ↗
              </a>
            )}
            <button className="outline" onClick={copy}>
              Copy draft
            </button>
            {contact.email && (
              <a
                href={
                  "mailto:" +
                  contact.email +
                  "?body=" +
                  encodeURIComponent(message)
                }
              >
                Email designer
              </a>
            )}
            {contact.instagram && (
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>
            )}
          </div>
          <p role="status">
            {msg ||
              (!wa && !contact.email && !contact.instagram
                ? "Contact links aren’t set up yet. Copy this draft to share with the designer."
                : "")}
          </p>
        </Modal>
      )}
    </>
  );
}
function SitePreviews({ id, browsing }: { id: Site; browsing: boolean }) {
  const current = slugs.indexOf(id);
  const others = [...slugs.slice(current + 1), ...slugs.slice(0, current)];
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const at = (i: number) => (i + others.length) % others.length;
  const move = (step: number) => setIndex((i) => at(i + step));
  const target = others[index];
  const [industry, title] = sites[target];
  return (
    <div
      className="dockBrowser"
      role="group"
      aria-label="Website previews"
      onKeyDown={(event) => {
        if (event.target instanceof HTMLSelectElement) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="dockTools">
        <strong>Switch website</strong>
        <label>
          Jump to <ChevronDown size={16} aria-hidden="true" />
          <select
            aria-label="Jump to website"
            value={id}
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- each demo has its own document CSP
            onChange={(event) => location.assign("/" + event.target.value)}
          >
            {slugs.map((slug) => (
              <option key={slug} value={slug}>
                {sites[slug][0]}
                {slug === id ? " (current)" : ""}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="dockStage"
        onTouchStart={({ touches }) => {
          touch.current =
            touches.length === 1
              ? { x: touches[0].clientX, y: touches[0].clientY }
              : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = changedTouches[0].clientX - start.x;
          const dy = changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > Math.max(36, Math.abs(dy))) move(dx < 0 ? 1 : -1);
        }}
      >
        {browsing &&
          [-1, 0, 1].map((offset) => {
            const slug = others[at(index + offset)];
            return (
              <img
                key={slug}
                data-position={offset}
                src={"/preview/" + slug + ".webp"}
                alt=""
                width={880}
                height={550}
                draggable={false}
              />
            );
          })}
        <button
          aria-label="Show previous preview"
          tabIndex={-1}
          onClick={() => move(-1)}
        />
        <a href={"/" + target} aria-label={"Open " + title} tabIndex={-1} />
        <button
          aria-label="Show next preview"
          tabIndex={-1}
          onClick={() => move(1)}
        />
      </div>
      <div className="dockSteps">
        <button aria-label="Previous website" onClick={() => move(-1)}>
          <ArrowLeft size={19} />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <a href={"/" + target}>
            <strong>
              {title} <ArrowUpRight size={17} aria-hidden="true" />
            </strong>
            <span>
              {industry} · {index + 1} / {others.length}
            </span>
          </a>
        </div>
        <button aria-label="Next website" onClick={() => move(1)}>
          <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}
export function SiteBar({ id }: { id: Site }) {
  const [browsing, setBrowsing] = useState(false);
  return (
    <aside className="sitebar portfolioDock dentalDock" aria-label="Portfolio">
      <button
        className="switcher"
        popoverTarget="demoHub"
        aria-label="Portfolio · Switch website"
      >
        <Layers size={20} aria-hidden="true" /> Switch website{" "}
        <ChevronUp size={16} aria-hidden="true" />
      </button>
      <div
        id="demoHub"
        className="demoHub"
        popover="auto"
        role="group"
        aria-label="Portfolio navigation"
        onToggle={(event) => setBrowsing(event.newState === "open")}
      >
        <div className="dockIdentity">
          <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">
            <rect width="48" height="48" rx="10" fill="#ff5926" />
            <path
              fill="#161616"
              d="M5 10h23v7h-8v21h-7V17H5zm28 0h8v19q0 10-12 10h-5v-7h5q4 0 4-4z"
            />
          </svg>
          <div>
            <strong>Tulya Jain</strong>
            <span>Full Stack Developer</span>
          </div>
          <button
            aria-label="Close portfolio"
            popoverTarget="demoHub"
            popoverTargetAction="hide"
          >
            <X size={20} />
          </button>
        </div>
        <SitePreviews id={id} browsing={browsing} />
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="portfolioHome" href="/#collection">
          <LayoutGrid size={18} /> Explore All Websites{" "}
          <ArrowUpRight size={18} />
        </a>
        <Enquire site={id} />
      </div>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- navigation without JavaScript */}
        <a href="/#collection">Explore All Websites</a>
        {draft(id).wa && (
          <a href={draft(id).wa || undefined}>
            Website development · WhatsApp Tulya
          </a>
        )}
        <style>
          {
            ".publication .sitebar.portfolioDock.dentalDock{position:static;inset:auto;width:100%;padding:8px}"
          }
        </style>
      </noscript>
    </aside>
  );
}
export function Nav({
  active,
  id,
  mark,
  links,
  action,
}: {
  id: Site;
  mark: ReactNode;
  active?: string;
  links: (string | [string, string])[];
  action?: ReactNode;
}) {
  const [open, set] = useState(false);
  return (
    <>
      <SiteBar id={id} />
      <header
        className="brandHead"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            set(false);
            e.currentTarget
              .querySelector<HTMLButtonElement>("button.menu")
              ?.focus();
          }
        }}
      >
        <a className="logo" href={"/" + id}>
          {id !== "dentist" && (
            <i
              className="sigil"
              aria-hidden="true"
              style={{ backgroundImage: "url(/" + id + "/icon.svg)" }}
            />
          )}
          {mark}
        </a>
        <nav aria-label={sites[id][1]} className={open ? "shown" : ""}>
          {links.map((link) => (
            <a
              key={String(link)}
              aria-current={
                typeof link !== "string" && link[0] === active
                  ? "page"
                  : undefined
              }
              href={
                typeof link === "string"
                  ? "#" + link.replaceAll(" ", "-")
                  : "/" + id + "/" + link[0]
              }
              onClick={() => set(false)}
            >
              {typeof link === "string" ? link : link[1]}
            </a>
          ))}
        </nav>
        {action}
        <button
          className="menu bare"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}
export function Select({
  label,
  value,
  options,
  change,
  display,
}: {
  label: string;
  value: string;
  options: readonly string[];
  change: (x: string) => void;
  display?: (x: string) => string;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {options.map((x) => (
          <option key={x} value={x}>
            {display ? display(x) : x}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Picks({
  label,
  items,
  value,
  change,
}: {
  label: string;
  items: readonly string[];
  value: number;
  change: (n: number) => void;
}) {
  return (
    <div className="row" role="group" aria-label={label}>
      {items.map((x, i) => (
        <button
          className="outline"
          key={x}
          aria-pressed={value === i}
          onClick={() => change(i)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
export function FAQs({ items }: { items: string[][] }) {
  return items.map(([q, a]) => (
    <details key={q}>
      <summary>{q}</summary>
      <p>{a}</p>
    </details>
  ));
}

"use client";
/* eslint-disable @next/next/no-img-element -- pre-rendered WebP sizes for static hosting */
import { useLayoutEffect, useState, useRef, type ReactNode } from "react";
import { ArrowUpRight, LayoutGrid, Menu, X } from "lucide-react";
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
      width="768"
      height={src === "dental0" ? 768 : 512}
      alt={alt}
      src={"/art/" + src + ".webp"}
      srcSet={
        src === "veil"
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
        className={site ? "ask" : "btn discuss"}
        onClick={() => {
          set(true);
          say("");
        }}
      >
        {label} <ArrowUpRight size={17} />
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
function Switch({ id }: { id: Site }) {
  const [open, toggle] = useState(false),
    [index, turn] = useState((slugs.indexOf(id) + 1) % slugs.length);
  const current = slugs[index];
  function move(offset: number) {
    turn((index + offset + slugs.length) % slugs.length);
  }
  return (
    <>
      <button
        aria-label="Switch website"
        className="switcher"
        onClick={() => toggle(true)}
      >
        <LayoutGrid size={17} />
        <span>Switch demo</span>
      </button>
      {open && (
        <Modal
          title="Explore websites"
          close={() => toggle(false)}
          keys={(key) => {
            if (key === "ArrowRight") move(1);
            if (key === "ArrowLeft") move(-1);
          }}
        >
          <div className="switchDeck">
            <a
              key={current}
              href={"/" + current}
              style={{ backgroundImage: "url(/preview/" + current + ".webp)" }}
              aria-label={"Visit " + sites[current][0]}
            ></a>
            <div>
              <button aria-label="Previous website" onClick={() => move(-1)}>
                ←
              </button>
              <a href={"/" + current} aria-live="polite">
                {sites[current][0]} ↗
              </a>
              <button aria-label="Next website" onClick={() => move(1)}>
                →
              </button>
            </div>
            <Select
              value={current}
              label="Jump to an industry"
              options={slugs}
              display={(v) => sites[v as Site][0]}
              change={(v) => turn(slugs.indexOf(v as Site))}
            />
          </div>
        </Modal>
      )}
    </>
  );
}
export function SiteBar({ id }: { id: Site }) {
  return (
    <aside className="sitebar" aria-label="Portfolio">
      <span>Demo Website · Tulya Jain</span>
      {/* Native navigation reloads the document-specific static CSP. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/#collection">Explore All Websites</a>
      <Switch id={id} />
      <Enquire site={id} />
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

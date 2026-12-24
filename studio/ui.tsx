"use client";
/* eslint-disable @next/next/no-img-element -- pre-rendered WebP sizes for static hosting */
import {
  useEffect,
  useLayoutEffect,
  useState,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ArrowUpRight, LayoutGrid, Menu, X } from "lucide-react";
import { contact, draft, sites, slugs, type Site } from "./registry";
import { day, pretty, run } from "./math";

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
        "/art/" +
        src +
        "-sm.webp 400w, /art/" +
        src +
        ".webp " +
        (["dental0","smile0","vows0","supper0"].includes(src) ? 1200 : 750) +
        "w"
      }
      sizes={sizes}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
export function Modal({ keys,
  title,
  close,
  children,
}: {
  title: string; keys?:(key:string)=>void;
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
      ref={ref} onKeyDown={e=>keys?.(e.key)}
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
export function SiteBar({ id }: { id: Site }) {
  return (
    <aside className="sitebar" aria-label="Portfolio">
      <span>Demo Website · Tulya Jain</span>
      {/* Native navigation reloads the document-specific static CSP. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/#collection">
        <LayoutGrid size={14} /> Explore All Websites
      </a>
      <Enquire site={id} />
    </aside>
  );
}
export function Nav({ active,
  id,
  mark,
  links,
  action,
}: {
  id: Site;
  mark: ReactNode; active?:string;
  links: (string|[string,string])[];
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
          {mark}
        </a>
        <nav aria-label={sites[id][1]} className={open ? "shown" : ""}>
          {links.map((link) => (
            <a
              key={String(link)} aria-current={typeof link!=="string"&&link[0]===active?"page":undefined}
              href={typeof link==="string"?"#"+link.replaceAll(" ","-"):"/"+id+"/"+link[0]}
              onClick={() => set(false)}
            >
              {typeof link==="string"?link:link[1]}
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
const subscribe = () => () => {};
export const useReady = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
export function dates(n = 5) {
  return run(n).map((i) => pretty(day(i + 1)));
}
export function useSlot(times = ["10 am", "2 pm", "4 pm"], blocked = -1) {
  const [d, set] = useState(0),
    [t, pick] = useState(0);
  const ready = useReady(),
    days = ready ? dates() : ["Tomorrow"];
  const error =
    d === blocked ? "Fully booked. Choose " + days[d + 1] + " instead." : "";
  return {
    reset: () => {
      set(0);
      pick(0);
    },
    error,
    summary: days[d] + " · " + times[t],
    fields: (
      <>
        <Select
          label="Day"
          value={days[d]}
          options={days}
          change={(x) => set(days.indexOf(x))}
          display={(x) => x + (days.indexOf(x) === blocked ? " · Full" : "")}
        />
        {error ? (
          <button className="outline" onClick={() => set(d + 1)}>
            Try {days[d + 1]}
          </button>
        ) : (
          <Select
            label="Time"
            value={times[t]}
            options={times}
            change={(x) => pick(times.indexOf(x))}
          />
        )}
      </>
    ),
  };
}
type FlowProps = {
  title: string; keys?:(key:string)=>void;
  children: ReactNode;
  summary: ReactNode;
  reset: () => void;
  close: () => void;
  error?: string;
  result?: string;
};
export function Flow({
  title,
  children,
  summary,
  reset,
  close,
  error,
  result = "No appointment was booked.",
}: FlowProps) {
  const [step, set] = useState(0);
  const start = useRef<HTMLDivElement>(null);
  useEffect(() => {
    start.current?.focus();
    start.current?.closest("dialog")?.scrollTo(0, 0);
  }, [step]);
  return (
    <Modal
      title={
        step === 0 ? title : step === 1 ? "Review · " + title : "Demo complete"
      }
      close={close}
    >
      <div ref={start} tabIndex={-1} className="step">
        {step === 2 ? (
          <p role="status">{result}</p>
        ) : (
          <small>Sample only · No real booking, payment or message</small>
        )}
        {step === 0 && children}
        {error ? (
          <p role="alert">{error}</p>
        ) : (
          <div className="receipt" aria-live="polite">
            {summary}
          </div>
        )}
        <div className="row">
          {step === 0 && (
            <button className="btn" disabled={!!error} onClick={() => set(1)}>
              Review
            </button>
          )}
          {step === 1 && (
            <>
              <button className="btn" onClick={() => set(2)}>
                Finish demo
              </button>
              <button className="outline" onClick={() => set(0)}>
                Edit
              </button>
            </>
          )}
          <button
            className="bare"
            onClick={() => {
              reset();
              set(0);
              if (step === 2) close();
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </Modal>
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


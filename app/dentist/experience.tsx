"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- static documents each require their own CSP response headers */
import { Model } from "@/studio/model";
import { useState } from "react";
import {
  Guide,
  Props,
  Ask,
  Gallery,
  Notes,
  Questions,
  Feature,
  Shell,
} from "@/studio/site";
import { Picks, Pic } from "@/studio/ui";

import { entries } from "./data";
import { pages } from "./sections";
import "@fontsource-variable/manrope";
import "./brand.css";
import { Scene } from "@/studio/scroll-study";
import "./direction.css";
const g: Guide = {
  id: "dentist",
  theme: "mint",
  pages,
  mark: (
    <>
      <svg width="35" viewBox="0 0 40 42" aria-hidden>
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          d="M20 4C-6-8 1 22 7 36Q13 47 17 28Q20 19 23 28Q27 47 33 36C39 22 46-8 20 4"
        />
        <path
          d="M12 15Q20 24 28 15"
          fill="none"
          stroke="#F17861"
          strokeWidth="3"
        />
      </svg>
      Dental Studio
    </>
  ),
  action: "Appointment",
  subject: "Treatment",
  options: entries.map((t) => t.name),
  date: true,
  hours: "Daily · 9 am – 6 pm",
  close: "Let’s plan your first visit.",
  album: [
    ["clinic2", "The welcome desk"],
    ["clinic0", "Daylight in the surgery"],
    ["clinic1", "A chair-side explanation"],
    ["clinic3", "A closer look at the tools"],
  ],
  faq: [
    [
      "Who will see me?",
      "The general dentist leads the first assessment. Ask the clinic for the treating dentist’s registration details and specialist qualifications before choosing care. No professional credentials are claimed by this demonstration.",
    ],
    [
      "Can I bring someone?",
      "Yes. There’s room for a companion beside the chair.",
    ],
    [
      "What does ₹600 include?",
      "The first check-up covers discussion and examination. We explain any separate charges before further work.",
    ],
    [
      "What if I feel nervous?",
      "Start with a chat away from the chair. Agree on a hand signal to pause at any time.",
    ],
    [
      "Can I ask about access?",
      "We can describe the step-free entrance, seating and space around the chair before a visit.",
    ],
  ],
};
/* eslint-disable @next/next/no-img-element -- responsive local artwork */
function Art({
  name,
  alt = "",
  hero = false,
}: {
  name: string;
  alt?: string;
  hero?: boolean;
}) {
  const size = name === "dsface" ? 1024 : name === "dsmodel" ? 620 : 512;
  return (
    <img
      className="pic"
      src={"/art/" + name + ".webp"}
      srcSet={
        "/art/" + name + "-sm.webp 400w, /art/" + name + ".webp " + size + "w"
      }
      sizes={
        hero ? "(max-width:700px) 100vw, 48vw" : "(max-width:700px) 44vw, 25vw"
      }
      alt={alt}
      width={size}
      height={size}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
function Care() {
  return (
    <section className="care wrap" id="care">
      <div>
        <small>Treatments</small>
        <h2>Care for your smile.</h2>
        <a href="/dentist/treatments">All treatments ↗</a>
      </div>
      {[0, 1, 5, 6].map((n, i) => (
        <a key={n} href={"/dentist/treatments/" + entries[n].slug}>
          <Art name={"dsart" + i} />
          <h3>{entries[n].name} ↗</h3>
          <p>{entries[n].desc}</p>
        </a>
      ))}
    </section>
  );
}
function Explorer() {
  const [n, set] = useState(0),
    groups = ["All", "Routine care", "Appearance", "Repair", "Urgent"];
  return (
    <section className="wrap stack discover">
      <h2>What brings you in?</h2>
      <p>
        Consultation fees cover the visit only. Ask about the treating dentist’s
        registration and relevant training before choosing care.
      </p>
      <Picks label="Treatment type" items={groups} value={n} change={set} />
      <div aria-live="polite">
        {entries
          .filter((x) => !n || x.group === groups[n])
          .map((t) => (
            <a key={t.slug} href={"/dentist/treatments/" + t.slug}>
              <Pic src={t.img} alt="" />
              <div>
                <b>{t.name}</b>
                <p>{t.desc}</p>
              </div>
              <span>
                {t.time}　{t.fee} ↗
              </span>
            </a>
          ))}
      </div>
    </section>
  );
}
function Walk() {
  const [i, set] = useState(0);
  return (
    <section className="wrap duo walk">
      <div className="stack">
        <small>Your first half hour</small>
        <h2>One step at a time.</h2>
        {[
          "Say hello · 5 min",
          "Take a look · 15 min",
          "Make a plan · 10 min",
        ].map((x, n) => (
          <button key={x} aria-pressed={i === n} onClick={() => set(n)}>
            {x}　↗
          </button>
        ))}
        <p aria-live="polite">
          {
            [
              "Meet the team and decide where you’d like to start.",
              "Follow along with a hand mirror while the dentist explains what they see.",
              "Take home an outline of options with the cost and time for each.",
            ][i]
          }
        </p>
      </div>
      <Pic
        key={i}
        src={"clinic" + [2, 0, 1][i]}
        alt={["Reception", "Dental chair", "Conversation with the dentist"][i]}
      />
    </section>
  );
}
function Tooth() {
  const [i, see] = useState(0);
  return (
    <section id="anatomy" className="anatomy duo wrap">
      <Model subject="tooth">
        <Pic src="section" alt="Cutaway illustration of tooth layers" />
      </Model>
      <div className="stack">
        <small>INSIDE A TOOTH</small>
        <h2>
          Three layers,
          <br />
          one small space.
        </h2>
        <Picks
          label="Illustration key"
          items={["Enamel", "Dentine", "Pulp"]}
          value={i}
          change={see}
        />
        <p aria-live="polite">
          {
            [
              "Look for the white outer shell over the crown.",
              "The warm golden band sits just beneath the enamel.",
              "The branching coral centre continues down through the roots.",
            ][i]
          }
        </p>
      </div>
    </section>
  );
}
function VisitCard() {
  const [selected, save] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const topics = [
    [
      "Comfort",
      "How will we pause?",
      "Agree on a hand signal before you start. Ask whether you can bring headphones or have a friend sit in.",
    ],
    [
      "Options",
      "Can we take it in stages?",
      "Ask the dentist to sketch the options and mark which decisions can wait. Take a copy away to read in your own time.",
    ],
    [
      "Costs",
      "What does the estimate cover?",
      "Ask for an itemised plan that separates the visit, any scans and follow-up appointments.",
    ],
  ];
  return (
    <section className="visitSlip wrap duo">
      <div className="stack">
        <small>First visit companion</small>
        <h2>Questions to bring.</h2>
        <Picks
          label="Visit questions"
          items={topics.map((t) => t[0])}
          value={step}
          change={setStep}
        />
      </div>
      <div aria-live="polite">
        <article key={step}>
          <small>Dental Studio　/　0{step + 1}</small>
          <h3>{topics[step][1]}</h3>
          <p>{topics[step][2]}</p>
          <label className="keepQuestion">
            <input
              type="checkbox"
              checked={selected.includes(step)}
              onChange={(e) =>
                save(
                  e.target.checked
                    ? [...selected, step]
                    : selected.filter((n) => n !== step),
                )
              }
            />
            Add to my visit list
          </label>
        </article>
      </div>
      {selected.length > 0 && (
        <div className="visitList" aria-live="polite">
          <h3>My visit list</h3>
          <ul>
            {selected.map((n) => (
              <li key={n}>
                <label>
                  <input
                    type="checkbox"
                    checked
                    onChange={() => save(selected.filter((j) => j !== n))}
                  />
                  {topics[n][1]}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default function Page({ section = "", detail = -1 }: Props) {
  const t = entries[detail];
  const intro = (
    <Feature
      title="Start with a conversation."
      kicker="MEET THE TEAM"
      image="clinic1"
      copy="The lead dentist talks through each choice with a model and a mirror. A chair-side assistant keeps the pace comfortable, and a coordinator explains fees before you leave."
      href="/dentist/about"
      label="Inside the clinic"
    />
  );
  return (
    <Shell g={g} section={section} detail={!!t}>
      {t ? (
        <>
          <section className="wrap duo">
            <div className="stack">
              <a href={"/" + g.id + "/treatments"}>← Treatments</a>
              <h1>{t.name}</h1>
              <p className="lead">{t.desc}</p>
              <strong>
                {t.time} · {t.fee}
              </strong>
              <p>{t.prep}</p>
              <Ask g={g} item={t.name} />
            </div>
            {[0, 1, 5, 6].includes(detail) ? (
              <Art
                name={"dsart" + [0, 1, 5, 6].indexOf(detail)}
                alt={t.name}
                hero
              />
            ) : (
              <Pic src={t.img} alt={t.name} hero />
            )}
          </section>
          <Walk />
          <VisitCard />
          <Questions g={g} />
        </>
      ) : section === "treatments" ? (
        <>
          <Explorer />
          <Tooth />
        </>
      ) : section === "patients" ? (
        <>
          <Walk />
          <VisitCard />
          <Notes
            title="Before you arrive"
            rows={[
              [
                "Your questions",
                "Make a short list of what you want to cover. Bring any previous estimates you want to discuss.",
              ],
              [
                "A little extra time",
                "Allow ten minutes for a quiet introduction. We’ll explain who will be in the room.",
              ],
              [
                "After your visit",
                "Ask for a copy of the cost breakdown. You can decide on further visits later.",
              ],
            ]}
          />
          <Questions g={g} />
        </>
      ) : section === "gallery" ? (
        <>
          <Gallery g={g} title="From desk to chair" />
          <Feature
            reverse
            title="A pause between visits"
            image="clinic2"
            copy="A low reception counter and a quieter seating area make it easier to talk privately about fees or access."
          />
        </>
      ) : section === "about" ? (
        <>
          {intro}
          <Notes
            title="Care at your pace"
            rows={[
              [
                "Arrival",
                "Step-free reception, a low desk and seating for companions.",
              ],
              [
                "The room",
                "A daylight chair, a demonstration model and a second seat for conversations.",
              ],
              [
                "The handover",
                "A printed plan separates consultation time from optional work.",
              ],
            ]}
          />
          <Gallery g={g} />
        </>
      ) : !section ? (
        <>
          <Scene name="porcelain" travel={80}>
            <section className="dentalhero">
              <div className="dsCopy">
                <small>Family & cosmetic dentistry</small>
                <h1>
                  A better <br />
                  reason <br />
                  to smile<span>.</span>
                </h1>
                <p>
                  Gentle dental care for the whole family, from your first
                  check-up to a smile you feel at home in.
                </p>
                <div className="row">
                  <a className="btn" href="/dentist/contact">
                    Book a visit ↗
                  </a>
                  <a href="#care">Our treatments ↓</a>
                </div>
              </div>
              <figure>
                <div className="careOrbit" aria-hidden="true">
                  {[0, 1, 2, 3].map((n) => (
                    <span key={n}>
                      <Art name={"dsart" + n} />
                    </span>
                  ))}
                  <b>
                    Smile
                    <br />
                    studio
                  </b>
                </div>
                <Art
                  name="dsface"
                  alt="Smiling patient in the sunlit studio"
                  hero
                />
                <a
                  href="#anatomy"
                  aria-label="Explore a tooth in 3D"
                  className="pedestal"
                >
                  <Art name="dsmodel" hero />
                </a>
              </figure>
            </section>
          </Scene>
          <nav className="dsStrip" aria-label="Visit information">
            <a href="/dentist/patients">First visit · ₹600 ↗</a>
            <span>Daily · 9 am – 6 pm</span>
            <a href="/dentist/about">The studio ↗</a>
            <a href="#anatomy">Explore in 3D ↓</a>
          </nav>
          <Care />
          <Tooth />
          {intro}
          <Walk />
          <Feature
            image="clinic0"
            reverse
            title="Take a look around."
            copy="A quiet consultation space, a view of the trees and room for someone to sit with you."
            href="/dentist/gallery"
            label="Tour the rooms"
          />
          <Gallery g={g} title="Inside the studio" />
          <Questions g={g} />
        </>
      ) : null}
    </Shell>
  );
}

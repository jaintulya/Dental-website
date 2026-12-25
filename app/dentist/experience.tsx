"use client";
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
const g: Guide = {
  id: "dentist",
  theme: "mint",
  pages,
  mark: (
    <>
      <svg width="35" viewBox="0 0 40 42" aria-hidden>
        <path
          fill="currentColor"
          d="M20 4C-6-8 1 22 7 36Q13 47 17 28Q20 19 23 28Q27 47 33 36C39 22 46-8 20 4"
        />
      </svg>
      Dental Studio
    </>
  ),
  action: "Plan a visit",
  subject: "Treatment",
  options: entries.map((t) => t.name),
  date: true,
  hours: "Daily · 9 am – 6 pm",
  close: "Tell us what you’d like to explore.",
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
function Explorer() {
  const [n, set] = useState(0),
    groups = ["All", "Routine care", "Appearance", "Repair", "Urgent"];
  return (
    <section className="wrap stack discover">
      <small>THE CARE GUIDE</small>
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
        <small>YOUR FIRST HALF HOUR</small>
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
        <Pic src="dental0" alt="Cutaway illustration of tooth layers" />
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
            <Pic src={t.img} alt={t.name} hero />
          </section>
          <Walk />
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
          <section className="dentalhero">
            <div className="stack">
              <small>FAMILY DENTISTRY</small>
              <h1>
                Let’s talk
                <br />
                <em>smiles.</em>
              </h1>
              <p>
                Meet the team, explore your options and see the fees before your
                first visit.
              </p>
              <a href={"/" + g.id + "/treatments"} className="btn">
                Explore treatments ↗
              </a>
            </div>
            <figure>
              <Pic hero src="smile0" alt="A candid smile in warm sunlight" />
              <a className="anatomyPin" href="#anatomy">
                <Pic src="dental0" alt="" />
                Explore a tooth
                <br />
                in 3D ↘
              </a>
            </figure>
          </section>
          <div className="strip row">
            <span>First check-up · ₹600</span>
            <span>30 minutes</span>
            <span>Open daily</span>
          </div>
          <Tooth />
          <Explorer />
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
          <Questions g={g} />
        </>
      ) : null}
    </Shell>
  );
}

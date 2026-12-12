'use client';

import React, { useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useClinic } from './ClinicProvider';
import { PhotoSlot } from './PhotoSlot';

export function Results() {
  const {
    activeTreatmentIndex,
    selectTreatmentByIndex,
    selectBookingServiceAndScroll,
    resultsTablistRef,
  } = useClinic();

  const [sliderPercent, setSliderPercent] = useState(50);
  const [prevIndex, setPrevIndex] = useState(activeTreatmentIndex);
  const sliderBoxRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  if (prevIndex !== activeTreatmentIndex) {
    setPrevIndex(activeTreatmentIndex);
    setSliderPercent(50);
  }

  const activeTreatment =
    siteConfig.treatments[activeTreatmentIndex] ?? siteConfig.treatments[0];

  const updateFromClientX = (clientX: number) => {
    const box = sliderBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.max(
      0,
      Math.min(100, ((clientX - rect.left) / rect.width) * 100),
    );
    setSliderPercent(pct);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const stopDragging = () => {
    draggingRef.current = false;
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const count = siteConfig.treatments.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % count;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + count) % count;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = count - 1;

    if (next !== -1) {
      e.preventDefault();
      selectTreatmentByIndex(next, false);
      const nextBtn = resultsTablistRef.current?.children[next] as
        | HTMLElement
        | undefined;
      nextBtn?.focus();
    }
  };

  return (
    <section
      className="results"
      id="results"
      aria-labelledby="results-heading"
    >
      <div className="shell">
        <div className="eyebrow rv">{siteConfig.resultsSection.eyebrow}</div>
        <h2 id="results-heading" className="rv">
          {siteConfig.resultsSection.titleStart}{' '}
          <em>{siteConfig.resultsSection.titleAccent}</em>.
        </h2>
        <p className="lead rv">{siteConfig.resultsSection.lead}</p>

        <div
          ref={resultsTablistRef}
          className="chips"
          role="tablist"
          aria-label="Treatments"
        >
          {siteConfig.treatments.map((treatment, idx) => {
            const isSelected = idx === activeTreatmentIndex;
            return (
              <button
                key={treatment.id}
                type="button"
                id={`tab-${treatment.id}`}
                className="chip"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${treatment.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTreatmentByIndex(idx, false)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                {treatment.chipLabel}
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${activeTreatment.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTreatment.id}`}
          className="rg"
        >
          <div>
            <div
              ref={sliderBoxRef}
              className="ba"
              style={{ '--x': `${sliderPercent}%` } as React.CSSProperties}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
            >
              <PhotoSlot
                src={activeTreatment.afterImage}
                alt={activeTreatment.afterAlt}
                placeholderLabel="AFTER PHOTO"
                sizes="(max-width: 899px) 92vw, 52vw"
                className="ly af"
              />
              <PhotoSlot
                src={activeTreatment.beforeImage}
                alt={activeTreatment.beforeAlt}
                placeholderLabel="BEFORE PHOTO"
                sizes="(max-width: 899px) 92vw, 52vw"
                className="ly bf"
              />

              <span className="tg b">Before</span>
              <span className="tg a">After</span>

              <div className="ln" aria-hidden="true">
                <i>
                  <ArrowLeftRight size={20} strokeWidth={2} />
                </i>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(sliderPercent)}
                aria-label={`Compare before and after for ${activeTreatment.title}`}
                aria-valuetext={`${Math.round(sliderPercent)}% before image visible`}
                onChange={(e) => setSliderPercent(Number(e.target.value))}
              />
            </div>
            <p className="hint">{siteConfig.resultsSection.sliderHint}</p>
          </div>

          <div className="cs">
            <h3>{activeTreatment.title}</h3>
            <div className="story">
              <div>
                <b>Problem</b>
                <span>{activeTreatment.problem}</span>
              </div>
              <div>
                <b>What we did</b>
                <span>{activeTreatment.whatWeDid}</span>
              </div>
              <div>
                <b>Result</b>
                <span>{activeTreatment.result}</span>
              </div>
            </div>

            <div className="meta">
              {activeTreatment.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <a
              className="btn dark full"
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                selectBookingServiceAndScroll(activeTreatment.chipLabel);
              }}
            >
              {siteConfig.resultsSection.ctaLabel}
            </a>
            <p className="note">{activeTreatment.sampleNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

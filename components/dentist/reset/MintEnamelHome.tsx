'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { gsap, ScrollTrigger, useSmoothScroll, useScrollRefresh, prefersReducedMotion } from '@/lib/motion';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/dentist/reset/mint-enamel.module.css';

const STEPS = [
  { num: '01', title: '3D Digital Scan & Written Quote', note: 'Optical intraoral scan in under 5 minutes. Every treatment fee is printed before chair work begins.', img: '/assets/dentist/hero-operatory.jpg' },
  { num: '02', title: '16× Microscope Precision', note: 'Rubber-dam isolation and German optical magnification preserve maximum natural tooth structure.', img: '/assets/dentist/microscope-care.jpg' },
  { num: '03', title: 'Hand-Layered Ceramic Finish', note: 'Shade-matched under natural daylight lamps so restorations blend seamlessly beside enamel.', img: '/images/cases/veneers-after.jpg' },
];

const FEES = [
  { cat: 'Preventive', title: 'Consultation & Digital Scan', desc: 'Oral exam, X-ray review & printed plan', price: '₹600' },
  { cat: 'Preventive', title: 'Ultrasonic Scaling & Polish', desc: 'Gentle biofilm & stain removal session', price: '₹1,400' },
  { cat: 'Restorative', title: 'Microscope Root Canal', desc: '16× magnification & rubber-dam isolation', price: '₹5,500' },
  { cat: 'Restorative', title: 'Zirconia Ceramic Crown', desc: 'Digitally milled shade-matched crown', price: '₹9,500' },
  { cat: 'Cosmetic', title: 'Minimal-Prep Veneers', desc: 'Hand-layered porcelain per tooth', price: '₹14,000' },
  { cat: 'Cosmetic', title: 'In-Chair Whitening', desc: 'Desensitised single-visit shade lift', price: '₹8,500' },
] as const;

const DOCTORS = [
  { name: 'Dr. Kavya Nair', role: 'MDS · Endodontics & Microscope Care', img: '/images/doctor-1.jpg' },
  { name: 'Dr. Arjun Mehta', role: 'MDS · Implants & Oral Surgery', img: '/images/doctor-2.jpg' },
  { name: 'Dr. Ritu Deshmukh', role: 'MDS · Esthetic Smile Design', img: '/images/doctor-3.jpg' },
];

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export function MintEnamelHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroPhotoRef = useRef<HTMLDivElement>(null);
  const stepPinRef = useRef<HTMLElement>(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
  const [stepIdx, setStepIdx] = useState(0);
  const [split, setSplit] = useState(50);
  const [feeCat, setFeeCat] = useState<'All' | 'Preventive' | 'Restorative' | 'Cosmetic'>('All');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Morning · 09:30–13:00');
  const [done, setDone] = useState(false);

  useSmoothScroll({ lerp: 0.085 });
  useScrollRefresh(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      }
      if (heroPhotoRef.current) {
        gsap.to(heroPhotoRef.current, { yPercent: -10, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '#me-hero', start: 'top top', end: 'bottom top', scrub: true } });
      }
      if (stepPinRef.current) {
        ScrollTrigger.create({
          trigger: stepPinRef.current, start: 'top top', end: '+=150%', pin: true, scrub: 0.4,
          onUpdate: (self) => setStepIdx(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))),
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const filteredFees = feeCat === 'All' ? FEES : FEES.filter((f) => f.cat === feeCat);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setDone(true);
  };

  const waUrl = buildWhatsAppLink('919800000101', `Hi Mint & Enamel, appointment request for ${slot}. Name: ${name.trim()}.`);

  return (
    <div ref={rootRef} className={styles.dentistRoot}>
      <div className={styles.progressRail} aria-hidden="true"><div ref={progressBarRef} className={styles.progressFill} /></div>

      <header className={styles.header}>
        <Link href="/dentist" className={styles.brand}><span className={styles.brandDot} aria-hidden="true" /><span>Mint &amp; Enamel</span></Link>
        <nav className={styles.navLinks} aria-label="Dental studio navigation">
          <a href="#protocol">Precision</a>
          <a href="#cases">Smile Cases</a>
          <a href="#fees">Fees</a>
          <Link href="/dentist/treatments">Treatments</Link>
        </nav>
        <a href="#book" className={styles.coralBtn}>Book Visit</a>
      </header>

      <main>
        <section id="me-hero" className={styles.hero}>
          <div>
            <p className={styles.kicker}>Navrangpura, Ahmedabad · Mon–Sat 09:30–20:00</p>
            <h1 className={styles.heroTitle}>Calm dentistry, <em>brighter</em> mornings.</h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '46ch', color: 'var(--d-mute)', lineHeight: 1.65 }}>
              Daylight-filled operatories, Class-B sterilisation, microscope precision, and printed ₹
              estimates before a single procedure starts.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.8rem' }}>
              <a href="#book" className={styles.coralBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>Reserve Consultation →</a>
              <a href="#fees" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, paddingInline: '1.5rem', borderRadius: 999, border: '1.5px solid var(--d-emerald)', color: 'var(--d-emerald)', textDecoration: 'none', fontWeight: 700, fontSize: '0.82rem' }}>Explore Fees ↓</a>
            </div>
          </div>
          <div ref={heroPhotoRef} className={styles.heroPhoto}>
            <Image src="/assets/dentist/hero-operatory.jpg" alt="Daylight minimalist dental operatory" fill priority sizes="(max-width: 960px) 94vw, 48vw" style={{ objectFit: 'cover' }} />
          </div>
        </section>

        <section id="protocol" ref={stepPinRef} className={styles.stepPin}>
          <div className={styles.stepGrid}>
            <div>
              <p className={styles.kicker} style={{ color: '#A7F3D0' }}>01 · Clinical Precision</p>
              <h2 className={styles.h2} style={{ color: '#fff', marginBottom: '1.8rem' }}>Three calm steps.</h2>
              <div style={{ display: 'grid', gap: '0.85rem' }}>
                {STEPS.map((s, idx) => (
                  <button key={s.num} type="button" onClick={() => setStepIdx(idx)} className={`${styles.stepCard} ${idx === stepIdx ? styles.stepCardActive : ''}`}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', color: idx === stepIdx ? 'var(--d-coral)' : '#A7F3D0' }}>STEP {s.num}</div>
                    <div style={{ fontFamily: 'var(--d-display)', fontSize: '1.45rem', margin: '0.2rem 0' }}>{s.title}</div>
                    <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.5 }}>{s.note}</p>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', aspectRatio: '4 / 3', borderRadius: 24, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.28)' }}>
              <Image key={STEPS[stepIdx].img} src={STEPS[stepIdx].img} alt={STEPS[stepIdx].title} fill sizes="(max-width: 960px) 94vw, 46vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </section>

        <section id="cases" className={styles.bandWhite}>
          <div className={styles.wrap}>
            <p className={styles.kicker}>02 · Ceramic Case Preview</p>
            <h2 className={styles.h2}>Drag to compare porcelain finish.</h2>
            <div className={styles.compareStage}>
              <Image src="/images/cases/veneers-after.jpg" alt="Completed porcelain veneers clinical finish" fill sizes="(max-width: 1400px) 94vw, 1340px" style={{ objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - split}% 0 0)` }}>
                <Image src="/images/cases/veneers-before.jpg" alt="Initial tooth shade before veneers" fill sizes="(max-width: 1400px) 94vw, 1340px" style={{ objectFit: 'cover' }} />
              </div>
              <div className={styles.compareLine} style={{ left: `${split}%` }} aria-hidden="true" />
            </div>
            <input type="range" min={6} max={94} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare smile before and after veneers" style={{ width: '100%', accentColor: '#FF5A4E', marginTop: '1rem', cursor: 'pointer' }} />
          </div>
        </section>

        <section id="fees" className={styles.wrap}>
          <p className={styles.kicker}>03 · Transparent INR Fees (Sample)</p>
          <h2 className={styles.h2}>Written before we begin.</h2>
          <div className={styles.filterRow}>
            {(['All', 'Preventive', 'Restorative', 'Cosmetic'] as const).map((cat) => (
              <button key={cat} type="button" onClick={() => setFeeCat(cat)} className={`${styles.filterBtn} ${feeCat === cat ? styles.filterActive : ''}`}>{cat}</button>
            ))}
          </div>
          <div style={{ marginTop: '1.6rem', borderTop: '1px solid var(--d-rule)' }}>
            {filteredFees.map((f) => (
              <div key={f.title} className={styles.feeRow}>
                <div>
                  <strong style={{ fontFamily: 'var(--d-display)', fontSize: '1.3rem', fontWeight: 500 }}>{f.title}</strong>
                  <p style={{ margin: '0.2rem 0 0', color: 'var(--d-mute)', fontSize: '0.9rem' }}>{f.desc}</p>
                </div>
                <strong style={{ color: 'var(--d-emerald)', fontSize: '1.15rem', whiteSpace: 'nowrap' }}>{f.price}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bandWhite}>
          <div className={styles.wrap}>
            <p className={styles.kicker}>04 · Clinicians</p>
            <h2 className={styles.h2}>Calm specialists.</h2>
            <div className={styles.docGrid}>
              {DOCTORS.map((d) => (
                <TiltPlate key={d.name} maxTilt={5}>
                  <article>
                    <div className={styles.docImg}><Image src={d.img} alt={d.name} fill sizes="(max-width: 820px) 94vw, 31vw" style={{ objectFit: 'cover' }} /></div>
                    <h3 style={{ fontFamily: 'var(--d-display)', fontSize: '1.45rem', margin: '0.85rem 0 0.2rem' }}>{d.name}</h3>
                    <p style={{ margin: 0, color: 'var(--d-mute)', fontSize: '0.86rem' }}>{d.role}</p>
                  </article>
                </TiltPlate>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className={styles.wrap}>
          <div style={{ background: '#FFFFFF', borderRadius: 24, border: '1.5px solid var(--d-rule)', padding: 'clamp(1.6rem, 3.5vw, 2.8rem)', maxWidth: 680 }}>
            <p className={styles.kicker}>05 · Appointments</p>
            <h2 className={styles.h2} style={{ marginBottom: '1.2rem' }}>Book a calm visit.</h2>
            {done ? (
              <div><p>Slot request ready for <strong>{name}</strong> ({slot}).</p><a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.coralBtn}>Confirm on WhatsApp →</a></div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>Patient Name<input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required /></label>
                <label className={styles.label}>Mobile / WhatsApp<input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required /></label>
                <label className={styles.label}>Preferred Window<select className={styles.input} value={slot} onChange={(e) => setSlot(e.target.value)}><option>Morning · 09:30–13:00</option><option>Afternoon · 14:00–17:00</option><option>Evening · 17:00–20:00</option></select></label>
                <button type="submit" className={styles.coralBtn} style={{ width: '100%', minHeight: 50 }}>Request Chair Slot →</button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>MINT &amp; ENAMEL · Navrangpura, Ahmedabad · +91 98000 00101</span>
          <span>Sample demonstration site · Non-clinical notice · <Link href="/legal" style={{ color: '#A7F3D0', textDecoration: 'underline' }}>Privacy Notice</Link></span>
        </div>
      </footer>
    </div>
  );
}

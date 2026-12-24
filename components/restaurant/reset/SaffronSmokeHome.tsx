'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { TiltPlate } from '@/components/showcase/TiltPlate';
import { buildWhatsAppLink } from '@/lib/demo-whatsapp';
import styles from '@/components/restaurant/reset/saffron-smoke.module.css';

const MENU = {
  'Live Coal': [
    { name: 'Hearth-Seared Prawns & Scallops', note: 'Saffron emulsion, crisp curry leaf & lime oil', price: '₹890', veg: false },
    { name: 'Smoked Paneer Tikka', note: 'Hung saffron curd, charred peppers & ajwain', price: '₹480', veg: true },
    { name: 'Babul Lamb Seekh', note: 'Hand-minced shoulder, green chilli & mint chutney', price: '₹680', veg: false },
    { name: 'Charred Corn Galouti', note: 'Ghee-toasted miniature ulte tawe paratha', price: '₹420', veg: true },
  ],
  'Slow Brass': [
    { name: '14-Hour Black Dal', note: 'Finished overnight on cooling hearth embers', price: '₹460', veg: true },
    { name: 'Brass Handi Laal Maas', note: 'Whole Mathania chillies & clove dhungar smoke', price: '₹820', veg: false },
    { name: 'Ember Aubergine Bharta', note: 'Ash-blistered brinjal & warm garlic oil', price: '₹420', veg: true },
    { name: 'Smoked Butter Chicken', note: 'Charred thigh, tomato reduction & white butter', price: '₹640', veg: false },
  ],
  'Breads & Sweets': [
    { name: 'Kalonji Butter Naan', note: 'Clay-wall baked with cultured bilona ghee', price: '₹140', veg: true },
    { name: 'Pinched Khoba Roti', note: 'Heirloom wheat with ghee-trapping pockets', price: '₹180', veg: true },
    { name: 'Warm Jaggery Malpua', note: 'Saffron rabri & toasted almond slivers', price: '₹320', veg: true },
    { name: 'Clay-Pot Rose Phirni', note: 'Slow-set rice custard & pistachio', price: '₹280', veg: true },
  ],
} as const;

type MenuTab = keyof typeof MENU;

export function SaffronSmokeHome() {
  const [tab, setTab] = useState<MenuTab>('Live Coal');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('4 Guests');
  const [slot, setSlot] = useState('20:00');
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) return;
    setSent(true);
  };

  const waUrl = buildWhatsAppLink(
    '919800000104',
    `Hi Saffron Smoke, table request for ${guests} at ${slot}. Name: ${name.trim()}.`,
  );

  return (
    <div className={styles.restRoot}>
      <header className={styles.header}>
        <Link href="/restaurant" className={styles.brand}>Saffron Smoke</Link>
        <nav className={styles.navLinks} aria-label="Restaurant navigation">
          <a href="#fire">The Fire</a>
          <a href="#menu">Menu</a>
          <a href="#courtyard">Courtyard</a>
          <Link href="/restaurant/menu">Archive</Link>
        </nav>
        <a href="#reserve" className={styles.saffronBtn}>Reserve</a>
      </header>

      <main>

      <section className={styles.hero}>
        <Image
          src="/assets/restaurant/hero.jpg"
          alt="Candlelit walnut table with steaming seared scallops and prawns in saffron sauce, charred sea bass, and kalonji naan"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: '58% 55%' }}
        />
        <div className={styles.heroScrim} aria-hidden="true" />
        <div className={styles.heroFrame} aria-hidden="true" />
        <div className={styles.heroSeal}>
          Evening Hearth<br />Tue–Sun · 19:00–23:15
        </div>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>Bodakdev, Ahmedabad · Tue–Sun · 19:00–23:15</p>
          <h1 className={styles.heroTitle}>
            Wood fire, <em>saffron</em> &amp; late nights.
          </h1>
          <p className={styles.heroLead}>
            Seasoned desert logs lit each afternoon, coastal &amp; regional small plates seared on
            live coal, and brass handis simmered till dusk.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a href="#reserve" className={styles.saffronBtn} style={{ minHeight: 50, paddingInline: '1.8rem' }}>
              Reserve a Table →
            </a>
            <a
              href="#menu"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 50,
                paddingInline: '1.5rem',
                border: '1px solid rgba(250,240,224,0.45)',
                color: '#FAF0E0',
                textDecoration: 'none',
                fontFamily: 'var(--r-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              Read Menu ↓
            </a>
          </div>
        </div>
      </section>

      <section id="fire" className={styles.bandDark}>
        <div className={styles.section} style={{ paddingBlock: 0 }}>
          <p className={styles.kicker}>01 · Kitchen &amp; Craft</p>
          <h2 className={styles.h2}>From <em>coal</em> to table.</h2>
          <div className={styles.plateGrid}>
            <TiltPlate maxTilt={5}>
              <div className={styles.plateCard}>
                <Image src="/assets/restaurant/brass-hearth.jpg" alt="Overhead table spread with skewers, paneer tikka, and blistered naan" fill sizes="(max-width: 820px) 94vw, 42vw" style={{ objectFit: 'cover' }} />
                <div className={styles.plateCap}>Open Hearth Spread</div>
              </div>
            </TiltPlate>
            <TiltPlate maxTilt={5}>
              <div className={styles.plateCard}>
                <Image src="/assets/restaurant/dish-thali.jpg" alt="Copper handi dal with khoba roti and botanical cocktail" fill sizes="(max-width: 820px) 94vw, 28vw" style={{ objectFit: 'cover' }} />
                <div className={styles.plateCap}>Slow Brass Handis</div>
              </div>
            </TiltPlate>
            <TiltPlate maxTilt={5}>
              <div className={styles.plateCard}>
                <Image src="/assets/restaurant/chef.jpg" alt="Chef finishing dish at the open wood fire pass" fill sizes="(max-width: 820px) 94vw, 28vw" style={{ objectFit: 'cover' }} />
                <div className={styles.plateCap}>Chef at the Pass</div>
              </div>
            </TiltPlate>
          </div>
        </div>
      </section>

      <section id="menu" className={styles.section}>
        <p className={styles.kicker}>02 · Evening Ledger</p>
        <h2 className={styles.h2}>Seasonal <em>courses.</em></h2>
        <div className={styles.tabs} role="tablist" aria-label="Menu sections">
          {(Object.keys(MENU) as MenuTab[]).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`${styles.tabBtn} ${tab === t ? styles.tabActive : ''}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className={styles.menuList}>
          {MENU[tab].map((d) => (
            <div key={d.name} className={styles.menuRow}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span
                    aria-label={d.veg ? 'Vegetarian' : 'Non-vegetarian'}
                    style={{
                      width: 10,
                      height: 10,
                      border: `1.5px solid ${d.veg ? '#63c47f' : '#e03e1a'}`,
                      background: d.veg ? '#63c47f' : '#e03e1a',
                      display: 'inline-block',
                    }}
                  />
                  <strong style={{ fontFamily: 'var(--r-display)', fontSize: '1.6rem', fontWeight: 400 }}>{d.name}</strong>
                </div>
                <p style={{ margin: '0.25rem 0 0 1.2rem', color: 'var(--r-mute)', fontSize: '0.92rem' }}>{d.note}</p>
              </div>
              <span style={{ fontFamily: 'var(--r-mono)', fontSize: '0.95rem', color: 'var(--r-saffron)', whiteSpace: 'nowrap' }}>
                {d.price}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="courtyard" className={styles.bandDark}>
        <div className={styles.section} style={{ paddingBlock: 0 }}>
          <div style={{ position: 'relative', aspectRatio: '16/9', maxHeight: 560, overflow: 'hidden', border: '1px solid rgba(244,166,35,0.4)' }}>
            <Image src="/assets/restaurant/courtyard.jpg" alt="Terracotta courtyard lit by brass lanterns at dusk" fill sizes="(max-width: 1360px) 94vw, 1300px" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section id="reserve" className={styles.section}>
        <div style={{ display: 'grid', gap: '2.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', alignItems: 'start' }}>
          <div>
            <p className={styles.kicker}>03 · Reservations</p>
            <h2 className={styles.h2}>Hold a <em>courtyard</em> table.</h2>
            <p style={{ color: 'var(--r-mute)', marginTop: '1rem', maxWidth: '40ch', lineHeight: 1.65 }}>
              Evening seatings at 19:00 and 21:30. Weekend lunch served Sat–Sun from 12:30.
            </p>
          </div>
          <div className={styles.formBox}>
            {sent ? (
              <div>
                <h3 style={{ fontFamily: 'var(--r-display)', fontSize: '2.1rem', margin: 0 }}>{guests} at {slot}.</h3>
                <p style={{ color: 'var(--r-mute)' }}>Prepared for {name}.</p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.saffronBtn}>Confirm on WhatsApp →</a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <label className={styles.label}>
                  Guest Name
                  <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
                </label>
                <label className={styles.label}>
                  Mobile / WhatsApp
                  <input className={styles.input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" required />
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                  <label className={styles.label}>
                    Guests
                    <select className={styles.input} value={guests} onChange={(e) => setGuests(e.target.value)}>
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                      <option>8+ Guests</option>
                    </select>
                  </label>
                  <label className={styles.label}>
                    Time
                    <select className={styles.input} value={slot} onChange={(e) => setSlot(e.target.value)}>
                      <option>19:00</option>
                      <option>20:00</option>
                      <option>21:30</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className={styles.saffronBtn} style={{ width: '100%', minHeight: 50 }}>
                  Request Table →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

            </main>

      <footer className={styles.footer}>
        <div style={{ maxWidth: 1360, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
          <span>SAFFRON SMOKE · Bodakdev, Ahmedabad · +91 98000 00104</span>
          <span>
            Sample demonstration site ·{' '}
            <Link href="/legal" style={{ color: 'var(--r-saffron)', textDecoration: 'underline' }}>Privacy Notice</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}

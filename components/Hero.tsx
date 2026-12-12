import { ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { PhotoSlot } from './PhotoSlot';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="shell">
        <div>
          <div className="eyebrow">{siteConfig.hero.eyebrow}</div>
          <h1 id="hero-heading">
            {siteConfig.hero.titleLine1}
            <br />
            {siteConfig.hero.titleLine2Start} <em>{siteConfig.hero.titleAccent}</em>
          </h1>
          <p className="lead">{siteConfig.hero.lead}</p>

          <div className="cta">
            <a className="btn rose" href="#book">
              {siteConfig.hero.primaryCta}
            </a>
            <a className="btn line" href="#results">
              <span>{siteConfig.hero.secondaryCta}</span>
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="nums">
            {siteConfig.hero.stats.map((stat) => (
              <div key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hv">
          <PhotoSlot
            src={siteConfig.hero.heroImage}
            alt={siteConfig.hero.heroImageAlt}
            sizes="(max-width: 899px) 92vw, 48vw"
            preload
            className="arch"
            imageClassName="object-cover object-[50%_20%]"
            showLabelWhenEmpty={false}
          />

          <div className="tag a">
            <div className="stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  size={13}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            {siteConfig.hero.ratingTitle}
            <b>{siteConfig.hero.ratingValueText}</b>
          </div>

          <div className="tag b">
            Next open slot
            <b>{siteConfig.clinic.nextOpenSlot}</b>
          </div>
        </div>
      </div>
    </section>
  );
}

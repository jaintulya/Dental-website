import { siteConfig } from '@/data/site';

export function Process() {
  return (
    <section
      id="process"
      className="section-stone-soft"
      aria-labelledby="process-heading"
    >
      <div className="shell">
        <div className="eyebrow rv">{siteConfig.processSection.eyebrow}</div>
        <h2 id="process-heading" className="rv">
          {siteConfig.processSection.titleStart}{' '}
          <em>{siteConfig.processSection.titleAccent}</em>.
        </h2>

        <div className="pg rv">
          {siteConfig.processSection.steps.map((step) => (
            <div key={step.num} className="pst">
              <b>{step.num}</b>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

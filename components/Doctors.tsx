import { siteConfig } from '@/data/site';
import { PhotoSlot } from './PhotoSlot';

export function Doctors() {
  return (
    <section
      id="team"
      className="section-stone-soft"
      aria-labelledby="doctors-heading"
    >
      <div className="shell">
        <div className="eyebrow rv">{siteConfig.doctorsSection.eyebrow}</div>
        <h2 id="doctors-heading" className="rv">
          {siteConfig.doctorsSection.titleStart}{' '}
          <em>{siteConfig.doctorsSection.titleAccent}</em>.
        </h2>

        <div className="dg">
          {siteConfig.doctorsSection.doctors.map((doctor) => (
            <article key={doctor.id} className="doc rv">
              <PhotoSlot
                src={doctor.image}
                alt={doctor.imageAlt}
                placeholderLabel="PHOTO"
                sizes="(max-width: 767px) 92vw, (max-width: 899px) 46vw, 30vw"
                className="slot"
                imageClassName="object-cover object-[50%_18%]"
                style={{ background: doctor.placeholderBg }}
              />
              <h3>{doctor.name}</h3>
              <b>{doctor.role}</b>
              <p>{doctor.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

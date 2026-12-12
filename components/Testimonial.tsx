import { Star } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function Testimonial() {
  return (
    <section className="qt" aria-label="Patient review">
      <div className="shell rv">
        <div className="mk" aria-hidden="true">
          &ldquo;
        </div>
        <div
          className="stars"
          aria-label={`${siteConfig.testimonial.stars} out of 5 stars`}
        >
          {Array.from({ length: siteConfig.testimonial.stars }).map((_, idx) => (
            <Star
              key={idx}
              size={14}
              fill="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ))}
        </div>
        <blockquote>
          <p>{siteConfig.testimonial.quote}</p>
        </blockquote>
        <small>{siteConfig.testimonial.author}</small>
      </div>
    </section>
  );
}

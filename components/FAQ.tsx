'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-heading">
      <div className="shell">
        <div className="eyebrow rv">{siteConfig.faqSection.eyebrow}</div>
        <h2 id="faq-heading" className="rv">
          {siteConfig.faqSection.titleStart}{' '}
          <em>{siteConfig.faqSection.titleAccent}</em>.
        </h2>

        <div className="faq-list rv">
          {siteConfig.faqSection.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;
            return (
              <div key={item.id} className="faq-item">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? (
                        <Minus size={16} strokeWidth={2} />
                      ) : (
                        <Plus size={16} strokeWidth={2} />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="faq-panel"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

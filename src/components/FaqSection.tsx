import { useState } from 'react';
import { FAQS } from '../data/faq';
import { SITE } from '../data/site';
import { cn } from '../lib/format';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__inner">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow">
            <Icon name="sparkle" size={13} /> 07 · Good to Know
          </p>
          <h2 className="section-title" id="faq-title">
            Questions? <em>We’ve got you.</em>
          </h2>
          <p className="section-lede">
            Everything you need before you head to Kensington Ave. Still unsure? Give us a call.
          </p>
        </Reveal>

        <Reveal className="accordion" delay={80}>
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={cn('accordion__item', isOpen && 'is-open')} key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="accordion__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="accordion__icon" aria-hidden="true">
                      <Icon name="plus" size={18} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                <div
                  className="accordion__panel"
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  aria-hidden={!isOpen}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>

        <Reveal className="faq__cta" delay={120}>
          <div>
            <p className="faq__cta-hand">Still hungry?</p>
            <h3>Call the kitchen or order online.</h3>
          </div>
          <div className="faq__cta-actions">
            <a className="btn btn--gold btn--lg" href={SITE.phoneHref}>
              <Icon name="phone" size={17} /> {SITE.phoneDisplay}
            </a>
            <a
              className="btn btn--outline btn--lg"
              href={SITE.orderOnline}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online <Icon name="arrowUpRight" size={17} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

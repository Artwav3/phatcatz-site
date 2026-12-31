import { useId } from 'react';
import { SITE } from '../data/site';
import { useOpenStatus } from '../lib/hooks';
import { cn } from '../lib/format';
import { Icon } from './Icon';

export function Hero() {
  const status = useOpenStatus();
  const stampId = `stamp-${useId().replace(/:/g, '')}`;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__ghost" aria-hidden="true">
        SOUL
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <Icon name="sparkle" size={13} />
            Kensington Ave · Buffalo, NY
          </p>

          <h1 className="hero__title" id="hero-title">
            A Taste
            <br />
            <span className="hero__title-em">Above.</span>
          </h1>

          <p className="hero__hand">Soul food with soul.</p>

          <p className="hero__lede">
            Southern comfort food, hand-breaded fish fry, and cocktails made from Chef Kim’s family
            recipes. Family-owned on Kensington Ave — cooked to order and plated with plenty.
          </p>

          <div className="hero__ctas">
            <a
              className="btn btn--gold btn--lg"
              href={SITE.orderOnline}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online <Icon name="arrowUpRight" size={18} />
            </a>
            <a className="btn btn--outline btn--lg" href="#menu">
              Explore the Menu <Icon name="arrowRight" size={18} />
            </a>
          </div>

          <p className="hero__call">
            Prefer to call? <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </p>

          <div className="hero__proof">
            <a
              className="rating-pill"
              href={SITE.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Rated ${SITE.googleRating} out of 5 from ${SITE.googleReviewCount} Google reviews`}
            >
              <span className="stars" aria-hidden="true">
                <Icon name="star" size={13} />
                <Icon name="star" size={13} />
                <Icon name="star" size={13} />
                <Icon name="star" size={13} />
                <Icon name="star" size={13} className="star--dim" />
              </span>
              <strong>{SITE.googleRating}</strong>
              <span className="rating-pill__text">· {SITE.googleReviewCount} Google reviews</span>
            </a>

            <span className={cn('status-pill', status.open ? 'is-open' : 'is-closed')} title={status.detail}>
              <span className="dot" aria-hidden="true" />
              {status.label}
            </span>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="hero__stamp-svg">
              <defs>
                <path
                  id={stampId}
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <circle cx="60" cy="60" r="57" className="hero__stamp-bg" />
              <circle cx="60" cy="60" r="52" className="hero__stamp-ring" />
              <text className="hero__stamp-text">
                <textPath href={`#${stampId}`} startOffset="0" textLength="280" lengthAdjust="spacing">
                  PHATCATZ ★ A TASTE ABOVE ★
                </textPath>
              </text>
              <text x="60" y="70" textAnchor="middle" className="hero__stamp-star">
                ★
              </text>
            </svg>
          </div>

          <figure className="hero__frame">
            <img
              src="/images/hero-chef.webp"
              alt="Chef Kim Collins-Jones smiling and holding a platter of BBQ ribs at PhatCatz"
              width={1200}
              height={812}
              fetchPriority="high"
            />
            <figcaption className="hero__frame-caption">
              <span className="hero__frame-dot" aria-hidden="true" />
              <span>
                <strong>Chef Kim Collins-Jones</strong>
                <small>Owner, operator &amp; head chef</small>
              </span>
            </figcaption>
          </figure>

          <figure className="hero__polaroid">
            <img
              src="/images/fish-dinner.webp"
              alt="Haddock dinner with mac-n-cheese, greens, and cornbread"
              width={1400}
              height={788}
              loading="lazy"
            />
            <figcaption>Haddock dinner · $25.99</figcaption>
          </figure>
        </div>
      </div>

      <div className="container">
        <div className="hero__facts">
          <div className="hero__fact">
            <span className="hero__fact-label">Find us</span>
            <a className="hero__fact-value" href={SITE.googleMaps} target="_blank" rel="noopener noreferrer">
              {SITE.addressLine1}
            </a>
            <span className="hero__fact-sub">{SITE.addressLine2}</span>
          </div>
          <div className="hero__fact">
            <span className="hero__fact-label">Hours</span>
            <span className="hero__fact-value">Thu–Sun</span>
            <span className="hero__fact-sub">Sun brunch · 12–3:30 PM</span>
          </div>
          <div className="hero__fact">
            <span className="hero__fact-label">Call us</span>
            <a className="hero__fact-value" href={SITE.phoneHref}>
              {SITE.phoneDisplay}
            </a>
            <span className="hero__fact-sub">Questions or pickup orders</span>
          </div>
          <div className="hero__fact">
            <span className="hero__fact-label">Service</span>
            <span className="hero__fact-value">Dine-in · Takeout</span>
            <span className="hero__fact-sub">Full bar · Delivery available</span>
          </div>
        </div>
      </div>
    </section>
  );
}

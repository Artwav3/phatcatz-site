import { useState } from 'react';
import { AMENITIES, SITE } from '../data/site';
import { byDay, scheduleLabel, WEEK_ORDER } from '../lib/hours';
import { useOpenStatus } from '../lib/hooks';
import { cn, copyText } from '../lib/format';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function VisitSection() {
  const status = useOpenStatus();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyText(`${SITE.name}, ${SITE.addressFull}`);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="visit" className="section visit" aria-labelledby="visit-title">
      <div className="container visit__grid">
        <Reveal className="visit__info">
          <p className="eyebrow">
            <Icon name="sparkle" size={13} /> 06 · Plan Your Visit
          </p>
          <h2 className="section-title" id="visit-title">
            Come hungry.
            <br />
            <em>Leave happy.</em>
          </h2>
          <p className="visit__lede">
            Find us on Kensington Avenue in Buffalo. Pull up for dine-in, grab takeout, or order
            delivery — and come back Sunday for brunch.
          </p>

          <div className="visit__address">
            <span className="visit__address-icon" aria-hidden="true">
              <Icon name="pin" size={22} />
            </span>
            <div>
              <span className="mini-label">Address</span>
              <p>
                {SITE.addressLine1}
                <br />
                {SITE.addressLine2}
              </p>
            </div>
          </div>

          <div className="visit__ctas">
            <a className="btn btn--gold btn--lg" href={SITE.phoneHref}>
              <Icon name="phone" size={17} /> Call {SITE.phoneDisplay}
            </a>
            <a
              className="btn btn--outline btn--lg"
              href={SITE.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions <Icon name="arrowUpRight" size={17} />
            </a>
            <button type="button" className="btn btn--ghost btn--lg" onClick={handleCopy}>
              <Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Address copied!' : 'Copy address'}
            </button>
          </div>

          <div className="hours-card">
            <div className="hours-card__head">
              <h3>Hours</h3>
              <span className={cn('status-pill', status.open ? 'is-open' : 'is-closed')} title={status.detail}>
                <span className="dot" aria-hidden="true" />
                {status.label}
              </span>
            </div>
            <ul className="hours-list">
              {WEEK_ORDER.map((d) => {
                const s = byDay(d);
                const today = d === status.today.day;
                const closed = s.open === null;
                return (
                  <li
                    key={d}
                    className={cn('hours-row', today && 'is-today', closed && 'is-closed')}
                    aria-current={today ? 'date' : undefined}
                  >
                    <span className="hours-row__day">
                      {s.long}
                      {today && <em>Today</em>}
                    </span>
                    <span className="hours-row__time">{scheduleLabel(s)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="hours-card__note">
              <Icon name="info" size={15} /> Holiday hours can differ. Call ahead to confirm.
            </p>
          </div>

          <ul className="amenities" aria-label="Amenities and services">
            {AMENITIES.map((item) => (
              <li key={item}>
                <Icon name="check" size={13} strokeWidth={2.4} /> {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="visit__map" delay={100}>
          <iframe
            title={`Map showing ${SITE.name} at ${SITE.addressFull}`}
            src={SITE.mapEmbed}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className="visit__map-card">
            <span className="visit__map-pin" aria-hidden="true">
              <Icon name="pin" size={18} />
            </span>
            <div>
              <strong>{SITE.name}</strong>
              <span>{SITE.addressFull}</span>
            </div>
            <a href={SITE.googleMaps} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <Icon name="arrowUpRight" size={13} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import {
  BRUNCH_ITEMS,
  BRUNCH_ONLINE_ITEM,
  BRUNCH_SIDES,
  CROWN_MIMOSA,
  MIMOSAS,
  MIMOSA_PRICE,
} from '../data/brunch';
import { SITE } from '../data/site';
import { buildBrunchIcs, getBrunchStatus } from '../lib/hours';
import { useNow } from '../lib/hooks';
import { cn, formatPrice } from '../lib/format';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function BrunchSection() {
  const now = useNow(30_000);
  const status = getBrunchStatus(now);

  const handleAddToCalendar = () => {
    const { filename, content } = buildBrunchIcs(new Date());
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  return (
    <section id="brunch" className="section brunch" aria-labelledby="brunch-title">
      <div className="brunch__watermark" aria-hidden="true">
        BRUNCH
      </div>
      <div className="container">
        <div className="brunch__top">
          <Reveal className="brunch__copy">
            <p className="eyebrow">
              <Icon name="sparkle" size={13} /> 02 · Sundays only · 12:00–3:30 PM
            </p>
            <h2 className="section-title" id="brunch-title">
              Sunday Funday
              <br />
              <em>Brunch.</em>
            </h2>
            <p className="brunch__lede">
              Southern breakfast plates, chicken &amp; waffles, and $4 mimosas. Every Sunday from noon
              to 3:30 PM — come early and beat the church crowd.
            </p>

            <div className="brunch__status">
              {status.live ? (
                <div className="brunch-live" role="status">
                  <span className="brunch-live__dot" aria-hidden="true" />
                  <div>
                    <strong>Brunch is on now.</strong>
                    <span>Served until 3:30 PM today.</span>
                  </div>
                </div>
              ) : (
                <div
                  className="countdown"
                  aria-label={`Next brunch is ${status.dateLabel}, in ${status.days} days ${status.hours} hours ${status.minutes} minutes`}
                >
                  <div className="countdown__box">
                    <strong>{status.days}</strong>
                    <span>Days</span>
                  </div>
                  <div className="countdown__box">
                    <strong>{status.hours}</strong>
                    <span>Hours</span>
                  </div>
                  <div className="countdown__box">
                    <strong>{status.minutes}</strong>
                    <span>Min</span>
                  </div>
                  <div className="countdown__label">
                    <span>Next brunch</span>
                    <strong>{status.dateLabel}</strong>
                    <small>12:00 PM Buffalo time</small>
                  </div>
                </div>
              )}
              {status.live && (
                <p className="brunch__next">
                  Next brunch: <strong>{status.dateLabel}</strong> · 12:00 PM
                </p>
              )}
            </div>

            <div className="brunch__ctas">
              <button type="button" className="btn btn--gold btn--lg" onClick={handleAddToCalendar}>
                <Icon name="calendar" size={17} /> Add brunch to calendar
              </button>
              <a className="btn btn--outline btn--lg" href={SITE.phoneHref}>
                <Icon name="phone" size={16} /> Call to plan
              </a>
            </div>
            <p className="brunch__fine">
              Dine-in or takeout. Adds the next 12 Sundays to your calendar. Holiday hours can differ —
              call ahead.
            </p>
          </Reveal>

          <Reveal className="brunch__art" delay={100}>
            <figure className="brunch__photo brunch__photo--main">
              <img
                src="/images/chicken-waffles.webp"
                alt="Southern fried chicken and waffles with powdered sugar and strawberries"
                loading="lazy"
                width={1200}
                height={669}
              />
            </figure>
            <figure className="brunch__photo brunch__photo--small">
              <img
                src="/images/waffles-table.webp"
                alt="Honey Cajun wings piled high on a tray"
                loading="lazy"
                width={720}
                height={960}
              />
            </figure>
            <div className="brunch__sticker" aria-hidden="true">
              <span>Mimosas</span>
              <strong>$4</strong>
              <span>every Sunday</span>
            </div>
            <p className="brunch__hand" aria-hidden="true">
              Brunch, but make it soulful.
            </p>
          </Reveal>
        </div>

        <Reveal className="brunch-board-wrap" delay={80}>
          <div className="brunch-board">
            <header className="brunch-board__head">
              <div>
                <p className="brunch-board__kicker">PhatCatz Brunch</p>
                <p className="brunch-board__time">12 noon – 3:30 PM</p>
              </div>
              <p className="brunch-board__script">Sunday Funday</p>
            </header>

            <div className="brunch-board__grid">
              <ol className="brunch-list">
                {BRUNCH_ITEMS.map((item) => (
                  <li className="brunch-item" key={item.num}>
                    <span className="brunch-item__num">#{item.num}</span>
                    <div className="brunch-item__main">
                      <h3>{item.name}</h3>
                      {item.description && <p>{item.description}</p>}
                    </div>
                    <span className="brunch-item__price">{formatPrice(item.price)}</span>
                  </li>
                ))}
              </ol>

              <aside className="brunch-board__side">
                <div className="brunch-side-card">
                  <h3>Sides</h3>
                  <ul className="brunch-sides">
                    {BRUNCH_SIDES.map((side) => (
                      <li key={side.name}>
                        <span>{side.name}</span>
                        <strong>{formatPrice(side.price)}</strong>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="brunch-side-card brunch-side-card--mimosas">
                  <h3>
                    Mimosas <span>{formatPrice(MIMOSA_PRICE)}</span>
                  </h3>
                  <div className="mimosa-chips">
                    {MIMOSAS.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                  <p className="brunch-side-card__special">
                    <strong>{CROWN_MIMOSA.name}</strong>
                    <span>{formatPrice(CROWN_MIMOSA.price)}</span>
                  </p>
                </div>

                <div className={cn('brunch-side-card', 'brunch-side-card--online')}>
                  <p className="mini-label">Also on the online brunch menu</p>
                  <p className="brunch-side-card__special">
                    <strong>{BRUNCH_ONLINE_ITEM.name}</strong>
                    <span>{formatPrice(BRUNCH_ONLINE_ITEM.price)}</span>
                  </p>
                  <p className="brunch-side-card__desc">{BRUNCH_ONLINE_ITEM.description}</p>
                </div>
              </aside>
            </div>

            <p className="brunch-board__foot">
              Brunch prices come from PhatCatz’s printed brunch menu (checked December 2026). Prices and
              hours can change — call {SITE.phoneDisplay} to confirm.{' '}
              <a href={SITE.orderOnline} target="_blank" rel="noopener noreferrer">
                Order online <Icon name="arrowUpRight" size={12} />
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

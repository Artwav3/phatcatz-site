import { ORDER_LINKS, SITE } from '../data/site';
import { scheduleLabel, WEEK_ORDER, byDay } from '../lib/hours';
import { Icon } from './Icon';
import { Logo } from './Logo';

const EXPLORE = [
  { label: 'Menu', href: '#menu' },
  { label: 'Sunday Brunch', href: '#brunch' },
  { label: 'Our Story', href: '#story' },
  { label: 'Photos', href: '#photos' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit & Hours', href: '#visit' },
  { label: 'FAQ', href: '#faq' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__mega" aria-hidden="true">
          A Taste Above.
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#top" className="site-footer__logo" aria-label="PhatCatz Restaurant & Bar — back to top">
              <Logo size={68} />
            </a>
            <p>
              Southern soul food, Southern fish fry, and a full bar on Kensington Ave. Family-owned,
              cooked to order, and proud to be a Buffalo original.
            </p>
            <div className="site-footer__social">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" size={16} /> Facebook
              </a>
              <a href={SITE.googleMaps} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={16} /> Google Maps
              </a>
            </div>
          </div>

          <div className="site-footer__col">
            <h3>Explore</h3>
            <ul>
              {EXPLORE.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3>Order</h3>
            <ul>
              {ORDER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <Icon name="arrowUpRight" size={12} />
                  </a>
                </li>
              ))}
              <li>
                <a href={SITE.phoneHref}>
                  Call {SITE.phoneDisplay} <Icon name="phone" size={13} />
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col site-footer__col--visit">
            <h3>Visit</h3>
            <address>
              <a href={SITE.googleMaps} target="_blank" rel="noopener noreferrer">
                {SITE.addressLine1}
                <br />
                {SITE.addressLine2}
              </a>
            </address>
            <ul className="site-footer__hours">
              {WEEK_ORDER.filter((d) => byDay(d).open !== null).map((d) => {
                const s = byDay(d);
                return (
                  <li key={d}>
                    <span>{s.long}</span>
                    <span>{scheduleLabel(s)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="site-footer__legal">
          <p>
            © {year} {SITE.legalName} · {SITE.addressFull} · All rights reserved.
          </p>
          <p>
            Menu prices follow PhatCatz’s online ordering menu and printed brunch menu (checked December
            2026). Prices, hours, and availability can change — call{' '}
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> to confirm. Photos are from PhatCatz’s
            Google Maps listing, public promos, and guest reviews on Google and Yelp.
          </p>
          <a href="#top" className="site-footer__top">
            Back to top <Icon name="arrowUp" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

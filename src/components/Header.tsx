import { useCallback, useState } from 'react';
import { SITE } from '../data/site';
import { useOrder } from '../context/OrderContext';
import { useBodyLock, useDialogFocus, useEscape, useOpenStatus, useScrolled } from '../lib/hooks';
import { cn } from '../lib/format';
import { Icon } from './Icon';
import { Logo } from './Logo';

const NAV = [
  { label: 'Menu', href: '#menu' },
  { label: 'Brunch', href: '#brunch' },
  { label: 'Our Story', href: '#story' },
  { label: 'Photos', href: '#photos' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(14);
  const status = useOpenStatus();
  const { count, openTray } = useOrder();
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const panelRef = useDialogFocus<HTMLDivElement>(menuOpen);

  useBodyLock(menuOpen);
  useEscape(menuOpen, closeMenu);

  return (
    <>
      <header className={cn('site-header', scrolled && 'is-scrolled')}>
        <div className="container site-header__inner">
          <a href="#top" className="site-header__brand" aria-label="PhatCatz Restaurant & Bar — back to top">
            <Logo />
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <span
              className={cn('header-status', status.open ? 'is-open' : 'is-closed')}
              title={`${status.label} — ${status.detail}`}
            >
              <span className="dot" aria-hidden="true" />
              <span>{status.open ? 'Open now' : 'Closed'}</span>
            </span>

            <a
              className="btn btn--gold btn--sm header-order"
              href={SITE.orderOnline}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online
              <Icon name="arrowUpRight" size={15} />
            </a>

            <button
              type="button"
              className="tray-btn"
              onClick={openTray}
              aria-label={`Open your tray${count > 0 ? ` (${count} ${count === 1 ? 'item' : 'items'})` : ''}`}
            >
              <Icon name="bag" size={18} />
              <span className="tray-btn__label">Tray</span>
              {count > 0 && <span className="tray-btn__count">{count}</span>}
            </button>

            <button
              type="button"
              className={cn('nav-toggle', menuOpen && 'is-active')}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-nav" id="mobile-nav">
          <button
            type="button"
            className="mobile-nav__backdrop"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={closeMenu}
          />
          <div
            ref={panelRef}
            tabIndex={-1}
            className="mobile-nav__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="mobile-nav__head">
              <Logo size={42} />
              <button type="button" className="icon-btn" aria-label="Close menu" onClick={closeMenu}>
                <Icon name="x" size={20} />
              </button>
            </div>

            <nav className="mobile-nav__links" aria-label="Mobile navigation">
              {NAV.map((item, i) => (
                <a key={item.href} href={item.href} onClick={closeMenu}>
                  <span className="mobile-nav__num">0{i + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mobile-nav__foot">
              <p className={cn('status-pill', status.open ? 'is-open' : 'is-closed')}>
                <span className="dot" aria-hidden="true" />
                {status.label}
              </p>
              <a
                className="btn btn--gold btn--block"
                href={SITE.orderOnline}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                Order Online <Icon name="arrowUpRight" size={16} />
              </a>
              <a className="btn btn--outline btn--block" href={SITE.phoneHref} onClick={closeMenu}>
                <Icon name="phone" size={16} /> Call {SITE.phoneDisplay}
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--block"
                onClick={() => {
                  closeMenu();
                  openTray();
                }}
              >
                <Icon name="bag" size={16} /> View my tray {count > 0 ? `(${count})` : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

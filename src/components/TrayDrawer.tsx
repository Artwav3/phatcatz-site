import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { useOrder, type TrayLine } from '../context/OrderContext';
import { useBodyLock, useDialogFocus, useEscape } from '../lib/hooks';
import { copyText, formatMoney } from '../lib/format';
import { Icon } from './Icon';
import { CatMark } from './Logo';

export function buildOrderText(lines: TrayLine[], subtotal: number, name: string): string {
  const out: string[] = ['PHATCATZ — ORDER PAD', SITE.name, SITE.addressFull, ''];
  if (name.trim()) out.push(`Name: ${name.trim()}`);
  out.push('----------------------------------------');
  for (const line of lines) {
    out.push(`${line.qty}x ${line.name} — ${formatMoney(line.unitPrice * line.qty)}`);
    for (const opt of line.options) {
      out.push(`   ${opt.label}: ${opt.values.join(', ')}`);
    }
    if (line.note) out.push(`   Note: ${line.note}`);
  }
  out.push('----------------------------------------');
  out.push(`Subtotal: ${formatMoney(subtotal)}`);
  out.push('Extras and tax are due at checkout.');
  out.push(`Call ${SITE.phoneDisplay} to place this order, or order online.`);
  return out.join('\n');
}

export function TrayDrawer() {
  const {
    lines,
    count,
    subtotal,
    trayOpen,
    closeTray,
    setQty,
    removeLine,
    clearTray,
    customerName,
    setCustomerName,
  } = useOrder();
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const panelRef = useDialogFocus<HTMLElement>(trayOpen);

  useBodyLock(trayOpen);
  useEscape(trayOpen, closeTray);

  useEffect(() => {
    if (!trayOpen) setCopyState('idle');
  }, [trayOpen]);

  useEffect(() => {
    if (copyState !== 'copied') return;
    const id = window.setTimeout(() => setCopyState('idle'), 2400);
    return () => window.clearTimeout(id);
  }, [copyState]);

  if (!trayOpen) return null;

  const handleCopy = async () => {
    const ok = await copyText(buildOrderText(lines, subtotal, customerName));
    setCopyState(ok ? 'copied' : 'error');
  };

  const browseMenu = () => {
    closeTray();
    window.setTimeout(() => {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div className="drawer">
      <button type="button" className="drawer__backdrop" aria-label="Close tray" tabIndex={-1} onClick={closeTray} />
      <aside
        ref={panelRef}
        tabIndex={-1}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tray-title"
      >
        <header className="drawer__head">
          <div>
            <p className="eyebrow">
              <Icon name="bag" size={13} /> Your order
            </p>
            <h2 id="tray-title">
              The Tray
              <span>
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={closeTray} aria-label="Close tray">
            <Icon name="x" size={20} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <CatMark size={72} />
            <h3>Your tray is empty.</h3>
            <p>
              Add a dinner, some wings, or the mac everyone talks about. We’ll do the math — you call
              or order online to place it.
            </p>
            <button type="button" className="btn btn--gold" onClick={browseMenu}>
              Browse the menu <Icon name="arrowRight" size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              <ul className="tray-list">
                {lines.map((line) => (
                  <li className="tray-line" key={line.key}>
                    <div className="tray-line__top">
                      <h3>{line.name}</h3>
                      <span>{formatMoney(line.unitPrice * line.qty)}</span>
                    </div>
                    {line.options.map((opt) => (
                      <p className="tray-line__opt" key={opt.label}>
                        <span>{opt.label}:</span> {opt.values.join(', ')}
                      </p>
                    ))}
                    {line.note && <p className="tray-line__note">“{line.note}”</p>}
                    <div className="tray-line__controls">
                      <div className="qty-stepper qty-stepper--sm" role="group" aria-label={`Quantity for ${line.name}`}>
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty - 1)}
                          aria-label={`Decrease ${line.name} quantity`}
                        >
                          <Icon name="minus" size={13} />
                        </button>
                        <span>{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty + 1)}
                          disabled={line.qty >= 99}
                          aria-label={`Increase ${line.name} quantity`}
                        >
                          <Icon name="plus" size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="tray-line__remove"
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.name} from tray`}
                      >
                        <Icon name="trash" size={14} /> Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <button type="button" className="tray-clear" onClick={clearTray}>
                Clear tray
              </button>
            </div>

            <footer className="drawer__foot">
              <label className="tray-name" htmlFor="tray-name">
                <span>
                  Name for the order <em>optional</em>
                </span>
                <input
                  id="tray-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Kim"
                  maxLength={40}
                  autoComplete="given-name"
                />
              </label>

              <div className="tray-total">
                <span>Subtotal</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>
              <p className="tray-disclaimer">
                This tray is an order pad — it doesn’t send the order. Extra charges and tax are due
                at checkout. Call to order for pickup, or use online ordering or delivery.
              </p>

              <div className="tray-actions">
                <a className="btn btn--gold btn--block" href={SITE.phoneHref}>
                  <Icon name="phone" size={16} /> Call to order · {SITE.phoneDisplay}
                </a>
                <button type="button" className="btn btn--outline btn--block" onClick={handleCopy}>
                  <Icon name={copyState === 'copied' ? 'check' : 'copy'} size={16} />
                  {copyState === 'copied'
                    ? 'Order copied!'
                    : copyState === 'error'
                      ? 'Copy failed — try again'
                      : 'Copy order summary'}
                </button>
              </div>

              <div className="tray-links">
                <a href={SITE.orderOnline} target="_blank" rel="noopener noreferrer">
                  Order online <Icon name="arrowUpRight" size={13} />
                </a>
                <a href={SITE.doorDash} target="_blank" rel="noopener noreferrer">
                  DoorDash <Icon name="arrowUpRight" size={13} />
                </a>
                <a href={SITE.uberEats} target="_blank" rel="noopener noreferrer">
                  Uber Eats <Icon name="arrowUpRight" size={13} />
                </a>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

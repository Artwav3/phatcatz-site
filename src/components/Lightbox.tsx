import { useCallback, useEffect } from 'react';
import { useBodyLock, useDialogFocus, useEscape } from '../lib/hooks';
import { cn } from '../lib/format';
import { Icon } from './Icon';

export type LightboxItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  href?: string;
  hrefLabel?: string;
};

type LightboxProps = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  label?: string;
};

/** Full-screen photo viewer shared by the gallery and the review photos. */
export function Lightbox({ items, index, onClose, onIndexChange, label = 'Photo viewer' }: LightboxProps) {
  const total = items.length;
  const active = items[index];
  const dialogRef = useDialogFocus<HTMLDivElement>(true);

  const step = useCallback(
    (delta: number) => {
      if (total < 1) return;
      onIndexChange((index + delta + total) % total);
    },
    [index, onIndexChange, total],
  );

  useBodyLock(true);
  useEscape(true, onClose);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [step]);

  if (!active) return null;

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${label}: ${active.caption}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__bar">
        <span className="lightbox__count">
          {index + 1} / {total}
        </span>
        <button type="button" className="icon-btn icon-btn--light" onClick={onClose} aria-label="Close photo viewer">
          <Icon name="x" size={22} />
        </button>
      </div>

      {total > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => step(-1)}
          aria-label="Previous photo"
        >
          <Icon name="chevronLeft" size={26} />
        </button>
      )}

      <figure className="lightbox__frame">
        <img key={active.id} src={active.src} alt={active.alt} />
        <figcaption>
          {active.caption}
          {(active.credit || active.href) && (
            <span className="lightbox__meta">
              {active.credit && <span className="lightbox__credit">{active.credit}</span>}
              {active.href && (
                <a className="lightbox__link" href={active.href} target="_blank" rel="noopener noreferrer">
                  {active.hrefLabel ?? 'View source'} <Icon name="arrowUpRight" size={11} />
                </a>
              )}
            </span>
          )}
        </figcaption>
      </figure>

      {total > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => step(1)}
            aria-label="Next photo"
          >
            <Icon name="chevronRight" size={26} />
          </button>
          <div className="lightbox__dots">
            {items.map((it, i) => (
              <button
                type="button"
                key={it.id}
                className={cn('lightbox__dot', i === index && 'is-active')}
                onClick={() => onIndexChange(i)}
                aria-label={`View photo ${i + 1}: ${it.caption}`}
                aria-current={i === index || undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

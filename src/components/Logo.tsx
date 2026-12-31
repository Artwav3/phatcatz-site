import { useId, type CSSProperties } from 'react';
import { cn } from '../lib/format';

/** The PhatCatz cat with shades. Draws in a 64×64 box. */
export function CatMark({ size = 40, className, mono = false }: { size?: number; className?: string; mono?: boolean }) {
  const uid = useId().replace(/:/g, '');
  const gradientId = `cat-gold-${uid}`;
  const fill = mono ? 'currentColor' : `url(#${gradientId})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="PhatCatz cat logo"
    >
      {!mono && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffc04a" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M14 24 L12 10 L24 17 C27 15.8 30 15.2 32 15.2 C34 15.2 37 15.8 40 17 L52 10 L50 24 C52.6 28 53.4 33 52.6 37.5 C50.8 47 42 54 32 54 C22 54 13.2 47 11.4 37.5 C10.6 33 11.4 28 14 24 Z"
        fill={fill}
      />
      <rect x="17" y="27.5" width="13" height="8.5" rx="4.2" fill="#17130e" transform="rotate(-4 23.5 31.7)" />
      <rect x="34" y="27.5" width="13" height="8.5" rx="4.2" fill="#17130e" transform="rotate(4 40.5 31.7)" />
      <path d="M30 30 H34" stroke="#17130e" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M19.5 31.4l3-1.2M37.5 31.4l3-1.2" stroke="#ffe0a3" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <path d="M30.5 39 h3 l-1.5 2 z" fill="#17130e" />
      <path d="M25 43.5 Q32 48.5 39 43.5" fill="none" stroke="#17130e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({
  className,
  size = 58,
  light = false,
}: {
  className?: string;
  size?: number;
  light?: boolean;
}) {
  return (
    <span
      className={cn('logo', light && 'logo--light', className)}
      style={{ '--logo-size': `${size}px` } as CSSProperties}
    >
      <img
        className="logo__cats"
        src="/images/logo-cats.webp"
        alt=""
        width={620}
        height={623}
        aria-hidden="true"
      />
      <span className="logo__text">
        <span className="logo__top">
          <span className="logo__name">Phat</span>
          <span className="logo__script">Catz</span>
        </span>
        <span className="logo__tag">Restaurant &amp; Bar</span>
      </span>
    </span>
  );
}

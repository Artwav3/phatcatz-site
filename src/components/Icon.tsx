import type { CSSProperties } from 'react';

export type IconName =
  | 'arrowRight'
  | 'arrowUpRight'
  | 'arrowUp'
  | 'phone'
  | 'pin'
  | 'clock'
  | 'star'
  | 'bag'
  | 'plus'
  | 'minus'
  | 'x'
  | 'search'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chevronDown'
  | 'copy'
  | 'calendar'
  | 'check'
  | 'trash'
  | 'facebook'
  | 'sparkle'
  | 'users'
  | 'car'
  | 'info'
  | 'quote'
  | 'camera'
  | 'external';

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
};

const FILLED: Partial<Record<IconName, boolean>> = {
  star: true,
  facebook: true,
  sparkle: true,
  quote: true,
};

export function Icon({ name, size = 20, className, strokeWidth = 1.8, style }: IconProps) {
  const filled = FILLED[name];
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: filled ? 'currentColor' : 'none',
    stroke: filled ? 'none' : 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    style,
    'aria-hidden': true,
    focusable: false as const,
  };

  switch (name) {
    case 'arrowRight':
      return (
        <svg {...common}>
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      );
    case 'arrowUpRight':
    case 'external':
      return (
        <svg {...common}>
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      );
    case 'arrowUp':
      return (
        <svg {...common}>
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M5.2 3.5h3.1l1.7 4.2-2 1.4a12.3 12.3 0 0 0 6.9 6.9l1.4-2 4.2 1.7v3.1a1.7 1.7 0 0 1-1.9 1.7C10.4 20 4 13.6 3.5 5.4a1.7 1.7 0 0 1 1.7-1.9Z" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21Z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.2 2" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4L2.6 9.4l6.5-.9L12 2.6Z" />
        </svg>
      );
    case 'bag':
      return (
        <svg {...common}>
          <path d="M5.5 8h13l1.1 11.2a1.5 1.5 0 0 1-1.5 1.6H5.9a1.5 1.5 0 0 1-1.5-1.6L5.5 8Z" />
          <path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'minus':
      return (
        <svg {...common}>
          <path d="M5 12h14" />
        </svg>
      );
    case 'x':
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.6-3.6" />
        </svg>
      );
    case 'chevronLeft':
      return (
        <svg {...common}>
          <path d="m14.5 5-7 7 7 7" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg {...common}>
          <path d="m9.5 5 7 7-7 7" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg {...common}>
          <path d="m5 9 7 7 7-7" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...common}>
          <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.2" />
          <path d="M15.5 8.5V6.2A2.2 2.2 0 0 0 13.3 4H6.2A2.2 2.2 0 0 0 4 6.2v7.1a2.2 2.2 0 0 0 2.2 2.2h2.3" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
          <path d="M8 3v4M16 3v4M3.5 10h17M8 14h2M14 14h2M8 17.5h2" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="m5 12.5 4.5 4.5L19 6.5" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...common}>
          <path d="M4.5 7h15M9.5 7V5h5v2M6.5 7l.8 12a1.8 1.8 0 0 0 1.8 1.7h5.8a1.8 1.8 0 0 0 1.8-1.7l.8-12M10 11v5.5M14 11v5.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3Z" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M12 2.5c.6 4.9 2.6 7 7.5 7.5-4.9.6-6.9 2.6-7.5 7.5-.6-4.9-2.6-6.9-7.5-7.5 4.9-.5 6.9-2.6 7.5-7.5Zm6.5 12c.3 2.2 1.2 3.2 3.5 3.5-2.3.3-3.2 1.3-3.5 3.5-.3-2.2-1.2-3.2-3.5-3.5 2.3-.3 3.2-1.3 3.5-3.5Z" />
        </svg>
      );
    case 'users':
      return (
        <svg {...common}>
          <circle cx="9" cy="8.5" r="3.3" />
          <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0M16 5.6a3.2 3.2 0 0 1 0 6M18.2 14.4a5.6 5.6 0 0 1 3 5.1" />
        </svg>
      );
    case 'car':
      return (
        <svg {...common}>
          <path d="M4 16.5V11l2.2-4.5h11.6L20 11v5.5M3 11h18M5 16.5h14M7 19v-2.5M17 19v-2.5" />
          <circle cx="7.5" cy="13.5" r="1" />
          <circle cx="16.5" cy="13.5" r="1" />
        </svg>
      );
    case 'info':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5.5M12 7.6v.2" />
        </svg>
      );
    case 'quote':
      return (
        <svg {...common}>
          <path d="M9.6 5.3C6 6.9 3.6 10 3.6 14.2c0 2.8 1.7 4.6 4 4.6 2 0 3.5-1.5 3.5-3.6 0-2-1.4-3.4-3.2-3.4-.4 0-.8 0-1.1.2.4-2 1.8-3.5 4-4.6l-1.2-2.1Zm9.2 0c-3.6 1.6-6 4.7-6 8.9 0 2.8 1.7 4.6 4 4.6 2 0 3.5-1.5 3.5-3.6 0-2-1.4-3.4-3.2-3.4-.4 0-.8 0-1.1.2.4-2 1.8-3.5 4-4.6l-1.2-2.1Z" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...common}>
          <path d="M3.8 8.6h3.1l1.5-2.2h7.2l1.5 2.2h3.1A1.6 1.6 0 0 1 21.8 10.2v7.6a1.6 1.6 0 0 1-1.6 1.6H3.8a1.6 1.6 0 0 1-1.6-1.6v-7.6a1.6 1.6 0 0 1 1.6-1.6Z" />
          <circle cx="12" cy="13.7" r="3.3" />
        </svg>
      );
    default:
      return null;
  }
}

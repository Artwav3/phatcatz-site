import { SITE } from '../data/site';

export type DaySchedule = {
  /** JS weekday index: 0 = Sunday … 6 = Saturday */
  day: number;
  long: string;
  short: string;
  /** Minutes from midnight, Buffalo time. null = closed. */
  open: number | null;
  close: number | null;
};

/** Regular hours from PhatCatz's Google Maps and Yelp listings (checked Dec 2026). */
export const HOURS: DaySchedule[] = [
  { day: 1, long: 'Monday', short: 'Mon', open: null, close: null },
  { day: 2, long: 'Tuesday', short: 'Tue', open: null, close: null },
  { day: 3, long: 'Wednesday', short: 'Wed', open: null, close: null },
  { day: 4, long: 'Thursday', short: 'Thu', open: 16 * 60, close: 21 * 60 },
  { day: 5, long: 'Friday', short: 'Fri', open: 14 * 60, close: 21 * 60 },
  { day: 6, long: 'Saturday', short: 'Sat', open: 16 * 60, close: 21 * 60 },
  { day: 0, long: 'Sunday', short: 'Sun', open: 12 * 60, close: 18 * 60 },
];

export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

export function byDay(day: number): DaySchedule {
  return HOURS.find((h) => h.day === day) ?? HOURS[0];
}

export function formatClock(minutes: number): string {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatRange(open: number, close: number): string {
  return `${formatClock(open)} – ${formatClock(close)}`;
}

export function scheduleLabel(s: DaySchedule): string {
  if (s.open === null || s.close === null) return 'Closed';
  return formatRange(s.open, s.close);
}

type EtParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number; // 0 = Sunday
};

const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const etFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  weekday: 'short',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function getEtParts(date: Date | number = new Date()): EtParts {
  const d = typeof date === 'number' ? new Date(date) : date;
  const parts = etFormatter.formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day')),
    hour: Number(get('hour')) % 24,
    minute: Number(get('minute')),
    weekday: WEEKDAY_INDEX[get('weekday')] ?? 0,
  };
}

/** Convert a wall-clock time in America/New_York to a UTC timestamp (ms). */
export function etWallTimeToUtc(year: number, month: number, day: number, hour: number, minute: number): number {
  const desired = Date.UTC(year, month - 1, day, hour, minute, 0);
  let ts = desired;
  for (let i = 0; i < 3; i += 1) {
    const p = getEtParts(ts);
    const actual = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, 0);
    const diff = desired - actual;
    if (diff === 0) break;
    ts += diff;
  }
  return ts;
}

export type OpenStatus = {
  open: boolean;
  /** Short label for pills, e.g. "Open now · Closes 9 PM" */
  label: string;
  /** Longer helper line */
  detail: string;
  /** Minutes since midnight in Buffalo */
  nowMinutes: number;
  today: DaySchedule;
};

export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const p = getEtParts(now);
  const nowMinutes = p.hour * 60 + p.minute;
  const today = byDay(p.weekday);
  const timeShort = (m: number) => formatClock(m);

  if (today.open !== null && today.close !== null && nowMinutes >= today.open && nowMinutes < today.close) {
    return {
      open: true,
      label: `Open now · Closes ${timeShort(today.close)}`,
      detail: `${today.long}: ${formatRange(today.open, today.close)}`,
      nowMinutes,
      today,
    };
  }

  for (let offset = 0; offset <= 7; offset += 1) {
    const d = (p.weekday + offset) % 7;
    const s = byDay(d);
    if (s.open === null || s.close === null) continue;
    if (offset === 0 && nowMinutes >= s.open) continue;
    const when = offset === 0 ? `today at ${timeShort(s.open)}` : offset === 1 ? `tomorrow (${s.long}) at ${timeShort(s.open)}` : `${s.long} at ${timeShort(s.open)}`;
    return {
      open: false,
      label: offset === 0 ? `Closed · Opens ${timeShort(s.open)}` : `Closed · Opens ${s.short} ${timeShort(s.open)}`,
      detail: `Opens ${when}`,
      nowMinutes,
      today,
    };
  }

  return { open: false, label: 'Closed', detail: 'Call for hours', nowMinutes, today };
}

export type BrunchStatus = {
  live: boolean;
  /** UTC ms of the next (or current) Sunday noon in Buffalo */
  targetUtc: number;
  /** Date parts of that Sunday in Buffalo */
  targetDate: { year: number; month: number; day: number };
  days: number;
  hours: number;
  minutes: number;
  /** e.g. "Sunday, Jan 3" */
  dateLabel: string;
};

export const BRUNCH_START = 12 * 60; // 12:00 PM
export const BRUNCH_END = 15 * 60 + 30; // 3:30 PM

export function getBrunchStatus(now: Date = new Date()): BrunchStatus {
  const p = getEtParts(now);
  const mins = p.hour * 60 + p.minute;
  const live = p.weekday === 0 && mins >= BRUNCH_START && mins < BRUNCH_END;

  // Find the calendar date of the next Sunday (or today if it's Sunday before brunch ends).
  let offsetDays: number;
  if (p.weekday === 0) {
    offsetDays = mins < BRUNCH_START ? 0 : 7; // if brunch is live or finished, show the next one in 7 days for counting
  } else {
    offsetDays = 7 - p.weekday;
  }

  // Add days in calendar space using a UTC anchor at noon to avoid DST surprises.
  const anchor = new Date(Date.UTC(p.year, p.month - 1, p.day + offsetDays, 12, 0, 0));
  const targetDate = { year: anchor.getUTCFullYear(), month: anchor.getUTCMonth() + 1, day: anchor.getUTCDate() };
  let targetUtc = etWallTimeToUtc(targetDate.year, targetDate.month, targetDate.day, 12, 0);

  // If today is Sunday and it's before noon, target is today. If brunch is live, the
  // next countdown target is next Sunday, but "live" still shows on-now messaging.
  if (p.weekday === 0 && mins < BRUNCH_START) {
    targetUtc = etWallTimeToUtc(p.year, p.month, p.day, 12, 0);
  }

  const dateLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date(targetUtc));

  const remaining = Math.max(0, targetUtc - now.getTime());
  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);

  return {
    live,
    targetUtc,
    targetDate,
    days,
    hours,
    minutes,
    dateLabel: targetDate ? dateLabel : '',
  };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Build a downloadable .ics file for the next 12 Sunday brunches. */
export function buildBrunchIcs(now: Date = new Date()): { filename: string; content: string } {
  const p = getEtParts(now);
  const mins = p.hour * 60 + p.minute;
  let addDays: number;
  if (p.weekday === 0) {
    addDays = mins >= BRUNCH_END ? 7 : 0; // include today if brunch hasn't ended yet
  } else {
    addDays = 7 - p.weekday;
  }
  const anchor = new Date(Date.UTC(p.year, p.month - 1, p.day + addDays, 12, 0, 0));
  const y = anchor.getUTCFullYear();
  const mo = anchor.getUTCMonth() + 1;
  const d = anchor.getUTCDate();
  const dateStr = `${y}${pad(mo)}${pad(d)}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PhatCatz Restaurant & Bar//Sunday Brunch//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:America/New_York',
    'X-LIC-LOCATION:America/New_York',
    'BEGIN:DAYLIGHT',
    'TZOFFSETFROM:-0500',
    'TZOFFSETTO:-0400',
    'TZNAME:EDT',
    'DTSTART:19700308T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
    'END:DAYLIGHT',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:-0400',
    'TZOFFSETTO:-0500',
    'TZNAME:EST',
    'DTSTART:19701101T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:phatcatz-brunch-${dateStr}@phatcatz.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=America/New_York:${dateStr}T120000`,
    `DTEND;TZID=America/New_York:${dateStr}T153000`,
    'RRULE:FREQ=WEEKLY;COUNT=12',
    'SUMMARY:Sunday Funday Brunch at PhatCatz',
    `LOCATION:${SITE.name}\\, ${SITE.addressFull}`,
    `DESCRIPTION:Southern brunch plates\\, chicken & waffles\\, and $4 mimosas. Served Sundays from 12:00 to 3:30 PM. Call ${SITE.phoneDisplay} to confirm holiday hours.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return { filename: 'phatcatz-sunday-brunch.ics', content: lines.join('\r\n') + '\r\n' };
}

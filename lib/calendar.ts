export type CalendarEvent = { title: string; start: string; end?: string; kind: 'holiday' | 'company' | 'economy' };
export type Day = {
  date: string;
  day: number;
  past: boolean;
  today: boolean;
  /** first and last mark the ends of an event that runs over several days. */
  event?: CalendarEvent & { first: boolean; last: boolean };
};

// Real dates, up to June 2027. Sources: docs/homepage-design.md. A day can hold one event.
export const EVENTS: CalendarEvent[] = [
  { title: 'Markets closed', kind: 'holiday', start: '2026-12-25' },
  { title: 'Markets closed', kind: 'holiday', start: '2027-01-01' },
  { title: 'Jobs report', kind: 'economy', start: '2027-01-08' },
  { title: 'Inflation report', kind: 'economy', start: '2027-01-13' },
  { title: 'JPMorgan earnings', kind: 'company', start: '2027-01-14' },
  { title: 'Markets closed', kind: 'holiday', start: '2027-01-18' },
  { title: 'Fed meeting', kind: 'economy', start: '2027-01-26', end: '2027-01-27' },
  { title: 'Jobs report', kind: 'economy', start: '2027-02-05' },
  { title: 'Inflation report', kind: 'economy', start: '2027-02-11' },
  { title: 'Markets closed', kind: 'holiday', start: '2027-02-15' },
  { title: 'Jobs report', kind: 'economy', start: '2027-03-05' },
  { title: 'Inflation report', kind: 'economy', start: '2027-03-10' },
  { title: 'Fed meeting', kind: 'economy', start: '2027-03-16', end: '2027-03-17' },
  { title: 'Markets closed', kind: 'holiday', start: '2027-03-26' },
  { title: 'Jobs report', kind: 'economy', start: '2027-04-02' },
  { title: 'Inflation report', kind: 'economy', start: '2027-04-13' },
  { title: 'Fed meeting', kind: 'economy', start: '2027-04-27', end: '2027-04-28' },
  { title: 'Jobs report', kind: 'economy', start: '2027-05-07' },
  { title: 'Inflation report', kind: 'economy', start: '2027-05-12' },
  { title: 'Markets closed', kind: 'holiday', start: '2027-05-31' },
  { title: 'Jobs report', kind: 'economy', start: '2027-06-04' },
  { title: 'Fed meeting', kind: 'economy', start: '2027-06-08', end: '2027-06-09' },
  { title: 'Inflation report', kind: 'economy', start: '2027-06-10' },
  { title: 'Markets closed', kind: 'holiday', start: '2027-06-18' },
];

const WEEKS = 5;
const DAY = 86_400_000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date(date));

/** Five weeks starting with the current one. Days follow New York time. */
export function getCalendar(now: Date, events = EVENTS) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);
  const todayTime = Date.parse(today);
  const first = todayTime - new Date(todayTime).getUTCDay() * DAY;

  const days = Array.from({ length: WEEKS * 7 }, (_, i): Day => {
    const time = first + i * DAY;
    const date = iso(time);
    const event = events.find((e) => e.start <= date && date <= (e.end ?? e.start));
    return {
      date,
      day: new Date(time).getUTCDate(),
      past: date < today,
      today: date === today,
      event: event && { ...event, first: date === event.start, last: date === (event.end ?? event.start) },
    };
  });

  const last = days[days.length - 1].date;
  const months = [...new Set([today, last].map((date) => format(date, { month: 'long' })))];
  const upcoming = events
    .filter((e) => (e.end ?? e.start) >= today && e.start <= last)
    .sort((a, b) => a.start.localeCompare(b.start));
  return { days, months, upcoming };
}

/** "Jan 12", "Jan 12 to 14" or "Jan 30 to Feb 2". */
export function formatDates({ start, end }: Pick<CalendarEvent, 'start' | 'end'>) {
  const from = format(start, { month: 'short', day: 'numeric' });
  if (!end || end === start) return from;
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  return `${from} to ${format(end, sameMonth ? { day: 'numeric' } : { month: 'short', day: 'numeric' })}`;
}

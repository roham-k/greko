export type CalendarEvent = { title: string; start: string; end?: string };
export type Day = { date: string; day: number; past: boolean; today: boolean; event: boolean; flip: boolean };

// The market holidays are real. Every other event is a placeholder.
export const EVENTS: CalendarEvent[] = [
  { title: 'Markets closed', start: '2026-12-25' },
  { title: 'Product launch', start: '2026-12-30' },
  { title: 'Markets closed', start: '2027-01-01' },
  { title: 'Investor day', start: '2027-01-07' },
  { title: 'Conference', start: '2027-01-12', end: '2027-01-14' },
  { title: 'Markets closed', start: '2027-01-18' },
  { title: 'Earnings', start: '2027-01-21' },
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
    return {
      date,
      day: new Date(time).getUTCDate(),
      past: date < today,
      today: date === today,
      event: events.some((e) => e.start <= date && date <= (e.end ?? e.start)),
      // Picks one of the two arcs. It depends on the date alone, so a day keeps its shape every week.
      flip: ((Math.imul(time / DAY, 2654435761) >>> 0) >> 13) % 2 === 1,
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
export function formatDates({ start, end }: CalendarEvent) {
  const from = format(start, { month: 'short', day: 'numeric' });
  if (!end || end === start) return from;
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  return `${from} to ${format(end, sameMonth ? { day: 'numeric' } : { month: 'short', day: 'numeric' })}`;
}

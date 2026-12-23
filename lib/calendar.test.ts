import { expect, it } from 'vitest';
import { EVENTS, formatDates, getCalendar, type CalendarEvent } from './calendar';

const at = (time: string) => getCalendar(new Date(time));

it('shows five weeks from the Sunday of this week', () => {
  const { days, months } = at('2026-12-23T17:00:00Z');
  expect(days).toHaveLength(35);
  expect([days[0].date, days[34].date]).toEqual(['2026-12-20', '2027-01-23']);
  expect(days.filter((d) => d.today).map((d) => d.date)).toEqual(['2026-12-23']);
  expect(days.filter((d) => d.past)).toHaveLength(3);
  expect(months).toEqual(['December', 'January']);
});

it('uses the date in New York', () => {
  expect(at('2026-12-24T03:00:00Z').days.find((d) => d.today)?.date).toBe('2026-12-23');
});

const EVENTS_IN_TEST: CalendarEvent[] = [
  { title: 'Conference', kind: 'economy', start: '2027-01-12', end: '2027-01-14' },
  { title: 'Earnings', kind: 'company', start: '2027-01-18' },
];

it('marks every day of an event, and lists it until it ends', () => {
  const on = (time: string) => getCalendar(new Date(time), EVENTS_IN_TEST);
  expect(on('2027-01-13T17:00:00Z').days.filter((d) => d.event).map((d) => [d.day, d.event?.first, d.event?.last]))
    .toEqual([[12, true, false], [13, false, false], [14, false, true], [18, true, true]]);
  expect(on('2027-01-13T17:00:00Z').upcoming.map((e) => e.title)).toEqual(['Conference', 'Earnings']);
  expect(on('2027-01-15T17:00:00Z').upcoming.map((e) => e.title)).toEqual(['Earnings']);
});

it('writes dates without separators', () => {
  expect(formatDates({ start: '2027-01-12' })).toBe('Jan 12');
  expect(formatDates({ start: '2027-01-12', end: '2027-01-14' })).toBe('Jan 12 to 14');
  expect(formatDates({ start: '2027-01-30', end: '2027-02-02' })).toBe('Jan 30 to Feb 2');
});

it('event dates are valid, in order, and never share a day', () => {
  let previous = '';
  for (const { start, end = start } of EVENTS) {
    expect(new Date(start).toISOString().slice(0, 10)).toBe(start);
    expect(start > previous && end >= start).toBe(true);
    previous = end;
  }
});

import { expect, it } from 'vitest';
import { EVENTS, formatDates, getCalendar } from './calendar';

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

it('marks every day of an event, and lists it until it ends', () => {
  const during = at('2027-01-13T17:00:00Z');
  expect(during.days.filter((d) => d.event).map((d) => d.day)).toEqual([12, 13, 14, 18, 21]);
  expect(during.upcoming[0].title).toBe('Conference');
  expect(at('2027-01-15T17:00:00Z').upcoming[0].start).toBe('2027-01-18');
});

it('a day keeps its shape as the weeks move on', () => {
  const shape = (time: string) => at(time).days.find((d) => d.date === '2027-01-12')?.flip;
  expect(shape('2026-12-23T17:00:00Z')).toBe(shape('2027-01-05T17:00:00Z'));
});

it('writes dates without separators', () => {
  expect(formatDates({ title: '', start: '2027-01-12' })).toBe('Jan 12');
  expect(formatDates({ title: '', start: '2027-01-12', end: '2027-01-14' })).toBe('Jan 12 to 14');
  expect(formatDates({ title: '', start: '2027-01-30', end: '2027-02-02' })).toBe('Jan 30 to Feb 2');
});

it('event dates are valid and in order', () => {
  for (const { start, end = start } of EVENTS) {
    expect(new Date(start).toISOString().slice(0, 10)).toBe(start);
    expect(end >= start).toBe(true);
  }
});

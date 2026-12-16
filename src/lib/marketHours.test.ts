import { afterHoursEnd, isOutsideRegularHours } from './marketHours';

it.each([
  // Winter: New York is UTC-5, so the market opens at 14:30 UTC (21:30 in Thailand).
  { name: 'winter, a minute before the open', time: '2026-12-11T14:29:00Z', outside: true },
  { name: 'winter, the open', time: '2026-12-11T14:30:00Z', outside: false },
  { name: 'winter, last regular minute', time: '2026-12-11T20:59:00Z', outside: false },
  { name: 'winter, the close', time: '2026-12-11T21:00:00Z', outside: true },
  // Summer: UTC-4, everything is an hour earlier.
  { name: 'summer, the open', time: '2026-07-01T13:30:00Z', outside: false },
  { name: 'summer, the close', time: '2026-07-01T20:00:00Z', outside: true },
  { name: 'midnight in New York', time: '2026-12-11T05:00:00Z', outside: true },
])('$name: outside regular hours is $outside', ({ time, outside }) => {
  expect(isOutsideRegularHours(Date.parse(time) / 1000)).toBe(outside);
});

it.each([
  {
    name: 'winter: 20:00 New York is 01:00 UTC the next day',
    time: '2026-12-11T14:30:00Z',
    end: '2026-12-12T01:00:00Z',
  },
  { name: 'summer: an hour earlier', time: '2026-07-01T08:00:00Z', end: '2026-07-02T00:00:00Z' },
  {
    name: 'pre-market counts as the same New York day',
    time: '2026-12-11T09:00:00Z',
    end: '2026-12-12T01:00:00Z',
  },
])('afterHoursEnd, $name', ({ time, end }) => {
  expect(afterHoursEnd(Date.parse(time) / 1000)).toBe(Date.parse(end) / 1000);
});

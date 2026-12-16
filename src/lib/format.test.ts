import {
  formatCompactCurrency,
  formatNumber,
  formatPrice,
  formatSignedCurrency,
  formatSignedPercent,
  formatThaiDate,
  formatThaiDateTime,
  formatVolume,
} from './format';

const MINUS = '−';

it.each([
  { value: 1234.5, expected: '$1,234.50' },
  { value: 0.555, expected: '$0.56' },
])('formatPrice($value) gives $expected', ({ value, expected }) => {
  expect(formatPrice(value)).toBe(expected);
});

it('formatNumber is a price without the dollar sign', () => {
  expect(formatNumber(1234.5)).toBe('1,234.50');
  expect(formatNumber(-0.5)).toBe(`${MINUS}0.50`);
});

it.each([
  { value: 12.4, expected: '+$12.40' },
  { value: -86.1, expected: `${MINUS}$86.10` },
  { value: 0, expected: '$0.00' },
])('formatSignedCurrency($value) gives $expected', ({ value, expected }) => {
  expect(formatSignedCurrency(value)).toBe(expected);
});

it.each([
  { value: 2.14, expected: '+2.14%' },
  { value: -0.69, expected: `${MINUS}0.69%` },
  { value: 0, expected: '0.00%' },
])('formatSignedPercent($value) gives $expected', ({ value, expected }) => {
  expect(formatSignedPercent(value)).toBe(expected);
});

it('formatThaiDateTime moves UTC to Thai time, across midnight too', () => {
  expect(formatThaiDateTime('2026-12-12T00:59:00Z')).toBe('12 ธ.ค. 07:59 น.');
  expect(formatThaiDateTime('2026-12-11T17:05:00Z')).toBe('12 ธ.ค. 00:05 น.');
});

it.each([
  { value: 3129625883232, expected: '$3.13T' },
  { value: 950000000, expected: '$950M' },
])('formatCompactCurrency($value) gives $expected', ({ value, expected }) => {
  expect(formatCompactCurrency(value)).toBe(expected);
});

it('formatThaiDate keeps the calendar day and the Gregorian year', () => {
  expect(formatThaiDate('1999-01-22')).toBe('22 ม.ค. 1999');
});

it.each([
  { value: 52134567, expected: '52.1M' },
  { value: 187_000_000, expected: '187.0M' },
  { value: 840, expected: '840' },
])('formatVolume($value) gives $expected', ({ value, expected }) => {
  expect(formatVolume(value)).toBe(expected);
});

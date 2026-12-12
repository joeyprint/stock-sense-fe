import { formatPrice, formatSignedCurrency, formatSignedPercent } from './format';

const MINUS = '−';

it.each([
  { value: 1234.5, expected: '$1,234.50' },
  { value: 0.555, expected: '$0.56' },
])('formatPrice($value) gives $expected', ({ value, expected }) => {
  expect(formatPrice(value)).toBe(expected);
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

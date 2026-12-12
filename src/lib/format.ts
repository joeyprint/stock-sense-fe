// Number formats from Hi-fi "Docs · Price change": +$1,234.56 (+1.23%), minus is U+2212.
const MINUS = '−';
const twoDecimals = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const sign = (value: number) => (value > 0 ? '+' : value < 0 ? MINUS : '');

/** 1234.5 → "$1,234.50" (no plus sign; for prices). */
export function formatPrice(value: number) {
  return `${value < 0 ? MINUS : ''}$${twoDecimals.format(Math.abs(value))}`;
}

/** 12.4 → "+$12.40", -86.1 → "−$86.10", 0 → "$0.00". */
export function formatSignedCurrency(value: number) {
  return `${sign(value)}$${twoDecimals.format(Math.abs(value))}`;
}

/** 2.14 → "+2.14%", -0.69 → "−0.69%", 0 → "0.00%". */
export function formatSignedPercent(value: number) {
  return `${sign(value)}${twoDecimals.format(Math.abs(value))}%`;
}

// Gregorian on purpose: plain th-TH gives Buddhist years, which do not match the chart or the exchange.
const thaiDateTime = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
  timeZone: 'Asia/Bangkok',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** "2026-12-12T00:59:00Z" → "12 ธ.ค. 07:59 น." in Thai time, wherever the browser is. */
export function formatThaiDateTime(isoTime: string) {
  return `${thaiDateTime.format(new Date(isoTime))} น.`;
}

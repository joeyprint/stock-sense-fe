import { adx, bollinger, closes, macd, rsi, sma, supertrend, TREND_BARS, vwap } from './figures';

it('keeps the Supertrend under the price going up, over it going down, and turns once on the sample', () => {
  const { up, down } = supertrend(TREND_BARS);
  TREND_BARS.forEach((bar, index) => {
    if (index < 9) return expect([up[index], down[index]]).toEqual([null, null]);
    expect((up[index] === null) !== (down[index] === null)).toBe(true);
    if (up[index] !== null) expect(up[index]).toBeLessThan(bar.close);
    if (down[index] !== null) expect(down[index]).toBeGreaterThan(bar.close);
  });
  // The picture needs the turn soon after the top (bar 40), not at the very end.
  const turns = up.flatMap((value, index) =>
    index > 9 && (value === null) !== (up[index - 1] === null) ? [index] : [],
  );
  expect(turns).toHaveLength(1);
  expect(turns[0]).toBeGreaterThanOrEqual(40);
  expect(turns[0]).toBeLessThanOrEqual(50);
});

it('starts Bollinger after 20 days, with the average between its two bands', () => {
  const { upper, middle, lower } = bollinger(closes(TREND_BARS));
  expect(upper.slice(0, 19).every((value) => value === null)).toBe(true);
  upper.slice(19).forEach((value, index) => {
    expect(value).toBeGreaterThan(middle[index + 19]!);
    expect(middle[index + 19]).toBeGreaterThan(lower[index + 19]!);
  });
});

it('makes the MACD bars the gap between its two lines', () => {
  const { line, signal, histogram } = macd(closes(TREND_BARS));
  histogram.forEach((value, index) => expect(value).toBeCloseTo(line[index] - signal[index]));
});

it('gives RSI 100 when every move is up and 0 when every move is down', () => {
  const rising = Array.from({ length: 20 }, (_, index) => index);
  expect(rsi(rising).at(-1)).toBe(100);
  expect(rsi(rising.map((value) => -value)).at(-1)).toBe(0);
  expect(
    rsi(rising)
      .slice(0, 14)
      .every((value) => value === null),
  ).toBe(true);
});

it('reads ADX high while the sample climbs steadily, lower at its turn', () => {
  const values = adx(TREND_BARS);
  expect(values.slice(0, 27).every((value) => value === null)).toBe(true);
  expect(values[38]).toBeGreaterThan(25);
  expect(Math.min(...values.slice(40, 50).map(Number))).toBeLessThan(values[38]!);
});

it('averages volume plainly, and weighs VWAP by volume', () => {
  expect(sma([1, 2, 3, 4], 2)).toEqual([null, 1.5, 2.5, 3.5]);
  const bar = (price: number) => ({ open: price, high: price, low: price, close: price });
  // 10 at volume 3 and 20 at volume 1: 12.5, not the plain 15.
  expect(vwap([bar(10), bar(20)], [3, 1])).toEqual([10, 12.5]);
});

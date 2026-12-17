import { sketch, supertrend, TREND_BARS } from './figures';

it('draws straight lines between the points it is given', () => {
  expect(
    sketch(5, [
      [0, 10],
      [4, 30],
    ]),
  ).toEqual([10, 15, 20, 25, 30]);
});

it('keeps the Supertrend under the price going up, over it going down, and turns once on the sample', () => {
  const { up, down } = supertrend(TREND_BARS);
  TREND_BARS.forEach((bar, index) => {
    if (index < 9) return expect([up[index], down[index]]).toEqual([null, null]);
    expect((up[index] === null) !== (down[index] === null)).toBe(true);
    if (up[index] !== null) expect(up[index]).toBeLessThan(bar.close);
    if (down[index] !== null) expect(down[index]).toBeGreaterThan(bar.close);
  });
  const turns = up.filter(
    (value, index) => index > 9 && (value === null) !== (up[index - 1] === null),
  );
  expect(turns).toHaveLength(1);
});

import { isWholeRange, keepView } from './chartView';

const bars = (first: number, count: number) =>
  Array.from({ length: count }, (_, index) => ({
    time: first + index,
    open: 1,
    high: 1,
    low: 1,
    close: 1,
  }));

it.each([
  { name: 'everything', view: { from: 0, to: 59 }, expected: true },
  { name: 'everything, give or take rounding', view: { from: 0.1, to: 59 }, expected: true },
  { name: 'one bar less', view: { from: 1, to: 59 }, expected: false },
])('knows whether $name is the whole range', ({ view, expected }) => {
  expect(isWholeRange(view, 60)).toBe(expected);
});

it.each([
  {
    name: 'shows everything again when everything was showing',
    view: { from: 0, to: 59 },
    newBars: bars(100, 62),
    expected: null,
  },
  {
    name: 'follows the latest bar when it was on screen',
    view: { from: 40, to: 59 },
    newBars: bars(100, 62),
    expected: { from: 42, to: 61 },
  },
  {
    name: 'stays put on older bars when newer ones are added',
    view: { from: 10, to: 30 },
    newBars: bars(100, 62),
    expected: { from: 10, to: 30 },
  },
  {
    name: 'stays on the same times when old bars drop off the front',
    view: { from: 10, to: 30 },
    newBars: bars(103, 60),
    expected: { from: 7, to: 27 },
  },
  {
    name: 'stays put when the new bars share no time with the old',
    view: { from: 10, to: 30 },
    newBars: bars(900, 60),
    expected: { from: 10, to: 30 },
  },
])('$name', ({ view, newBars, expected }) => {
  expect(keepView(view, bars(100, 60), newBars)).toEqual(expected);
});

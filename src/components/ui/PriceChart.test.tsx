import { render, screen } from '@testing-library/react';
import { createChart } from 'lightweight-charts';
import { PriceChart } from './PriceChart';

// Lightweight Charts draws on canvas, which jsdom cannot do: check what we hand it instead.
const setData = jest.fn();
const addSeries = jest.fn(() => ({ setData }));
const remove = jest.fn();
// virtual: the package only ships an ESM "import" entry, which Jest's CommonJS resolver cannot find.
// shortcut: other tests that render PriceChart need this mock too; move it to moduleNameMapper if that happens.
jest.mock(
  'lightweight-charts',
  () => ({
    createChart: jest.fn(() => ({
      addSeries,
      remove,
      timeScale: () => ({ fitContent: jest.fn() }),
    })),
    LineSeries: 'line-series',
    CandlestickSeries: 'candle-series',
    ColorType: { Solid: 'solid' },
  }),
  { virtual: true },
);

const bar = (time: number, close: number) => ({
  time,
  open: close,
  high: close,
  low: close,
  close,
});
const RISING = [bar(1, 10), bar(2, 12)];
const FALLING = [bar(1, 12), bar(2, 10)];

beforeEach(() => {
  jest.clearAllMocks();
  document.documentElement.style.setProperty('--color-chart-up', 'green');
  document.documentElement.style.setProperty('--color-chart-dn', 'red');
});

it.each([
  { name: 'rising', bars: RISING, colour: 'green' },
  { name: 'falling', bars: FALLING, colour: 'red' },
])('draws a $name range as a $colour line of closes', ({ bars, colour }) => {
  render(<PriceChart bars={bars} summary="NVDA 1 เดือน" />);
  expect(addSeries).toHaveBeenCalledWith('line-series', expect.objectContaining({ color: colour }));
  expect(setData).toHaveBeenCalledWith([
    { time: 1, value: bars[0].close },
    { time: 2, value: bars[1].close },
  ]);
});

it('draws candles with up/down colours and passes OHLC through', () => {
  render(<PriceChart bars={RISING} type="candle" summary="NVDA" />);
  expect(addSeries).toHaveBeenCalledWith(
    'candle-series',
    expect.objectContaining({ upColor: 'green', downColor: 'red' }),
  );
  expect(setData).toHaveBeenCalledWith(RISING);
});

it('gives screen readers the summary and cleans the chart up on unmount', () => {
  const { unmount } = render(<PriceChart bars={RISING} summary="NVDA 1 เดือน ขึ้น 20.00%" />);
  expect(screen.getByText('NVDA 1 เดือน ขึ้น 20.00%')).toHaveClass('sr-only');
  unmount();
  expect(remove).toHaveBeenCalledTimes(1);
});

it('shows a message and skips the chart when nothing traded', () => {
  render(<PriceChart bars={[]} summary="NVDA" />);
  expect(screen.getByText('ไม่มีการซื้อขายในช่วงนี้')).toBeInTheDocument();
  expect(createChart).not.toHaveBeenCalled();
});

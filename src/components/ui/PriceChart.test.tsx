import { render, screen } from '@testing-library/react';
import { createChart } from 'lightweight-charts';
import { PriceChart } from './PriceChart';

// Lightweight Charts draws on canvas, which jsdom cannot do: check what we hand it instead.
const setData = jest.fn();
const applyOptions = jest.fn();
const addSeries = jest.fn((kind: string, options: object) => ({
  setData: (data: unknown[]) => setData(kind, data),
  priceScale: () => ({ applyOptions }),
  options,
}));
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
    AreaSeries: 'area-series',
    HistogramSeries: 'histogram-series',
    LineSeries: 'line-series',
    CandlestickSeries: 'candle-series',
    ColorType: { Solid: 'solid' },
  }),
  { virtual: true },
);

// Daily bars: midnight UTC.
const DAY = 86400;
const bar = (time: number, close: number, volume = 100) => ({
  time,
  open: close,
  high: close,
  low: close,
  close,
  volume,
});
const RISING = [bar(DAY, 10), bar(2 * DAY, 12)];
const FALLING = [bar(DAY, 12), bar(2 * DAY, 10)];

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
  expect(setData).toHaveBeenCalledWith('line-series', [
    { time: DAY, value: bars[0].close },
    { time: 2 * DAY, value: bars[1].close },
  ]);
});

it('draws candles with up/down colours and passes OHLC through', () => {
  render(<PriceChart bars={RISING} type="candle" summary="NVDA" />);
  expect(addSeries).toHaveBeenCalledWith(
    'candle-series',
    expect.objectContaining({ upColor: 'green', downColor: 'red' }),
  );
  expect(setData).toHaveBeenCalledWith('candle-series', [
    { time: DAY, open: 10, high: 10, low: 10, close: 10 },
    { time: 2 * DAY, open: 12, high: 12, low: 12, close: 12 },
  ]);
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

it('shows intraday bars in Thai time, and leaves daily dates alone', () => {
  // 14:30 and 14:35 UTC are 21:30 and 21:35 in Thailand.
  const opening = Date.UTC(2026, 11, 11, 14, 30) / 1000;
  render(<PriceChart bars={[bar(opening, 10), bar(opening + 300, 11)]} summary="NVDA" />);
  const thaiOpening = Date.UTC(2026, 11, 11, 21, 30) / 1000;
  expect(setData).toHaveBeenCalledWith('line-series', [
    { time: thaiOpening, value: 10 },
    { time: thaiOpening + 300, value: 11 },
  ]);
});

it('draws volume columns and shading only when asked', () => {
  const { unmount } = render(<PriceChart bars={RISING} summary="NVDA" />);
  expect(addSeries).toHaveBeenCalledTimes(1);
  unmount();

  addSeries.mockClear();
  const isShaded = (time: number) => time === DAY;
  render(<PriceChart bars={RISING} showVolume isShaded={isShaded} summary="NVDA" />);
  // Shading first: later series are drawn on top.
  expect(addSeries.mock.calls.map(([kind]) => kind)).toEqual([
    'area-series',
    'histogram-series',
    'line-series',
  ]);
  expect(setData).toHaveBeenCalledWith('histogram-series', [
    expect.objectContaining({ time: DAY, value: 100 }),
    expect.objectContaining({ time: 2 * DAY, value: 100 }),
  ]);
  expect(setData).toHaveBeenCalledWith('area-series', [
    expect.not.objectContaining({ topColor: 'transparent' }),
    expect.objectContaining({ topColor: 'transparent' }),
  ]);
});

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createChart } from 'lightweight-charts';
import { PriceChart } from './PriceChart';

// Lightweight Charts draws on canvas, which jsdom cannot do: check what we hand it instead.
const setData = jest.fn();
const applyOptions = jest.fn();
const applySeriesOptions = jest.fn();
const attachPrimitive = jest.fn();
const createPriceLine = jest.fn();
// Panes the chart has: the price, plus one per pane index a series asked for, less the removed ones.
let paneCount = 1;
const addSeries = jest.fn((kind: string, options: object, pane = 0) => {
  paneCount = Math.max(paneCount, pane + 1);
  return {
    setData: (data: unknown[]) => setData(kind, data),
    applyOptions: (options: object) => applySeriesOptions(kind, options),
    priceScale: () => ({ applyOptions }),
    attachPrimitive,
    createPriceLine,
    options,
  };
});
const removeSeries = jest.fn();
const removePane = jest.fn((index: number) => {
  paneCount = Math.min(paneCount, index);
});
const setStretchFactor = jest.fn();
const attachPanePrimitive = jest.fn();
const panes = () =>
  Array.from({ length: paneCount }, () => ({
    setStretchFactor,
    attachPrimitive: attachPanePrimitive,
  }));
const remove = jest.fn();
const fitContent = jest.fn();
const subscribeCrosshairMove = jest.fn();
const setVisibleLogicalRange = jest.fn();
let visibleRange: { from: number; to: number } | null;
// virtual: the package only ships an ESM "import" entry, which Jest's CommonJS resolver cannot find.
// shortcut: other tests that render PriceChart need this mock too; move it to moduleNameMapper if that happens.
jest.mock(
  'lightweight-charts',
  () => ({
    createChart: jest.fn(() => {
      paneCount = 1;
      return {
        addSeries,
        removeSeries,
        removePane,
        panes,
        remove,
        subscribeDblClick: jest.fn(),
        subscribeCrosshairMove,
        applyOptions: jest.fn(),
        timeScale: () => ({
          fitContent,
          setVisibleLogicalRange,
          applyOptions: jest.fn(),
          subscribeSizeChange: jest.fn(),
          getVisibleLogicalRange: () => visibleRange,
        }),
      };
    }),
    AreaSeries: 'area-series',
    HistogramSeries: 'histogram-series',
    LineSeries: 'line-series',
    CandlestickSeries: 'candle-series',
    ColorType: { Solid: 'solid' },
    LineStyle: { Solid: 0, Dashed: 2 },
    TrackingModeExitMode: { OnTouchEnd: 0 },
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
  visibleRange = null;
  document.documentElement.style.setProperty('--color-chart-up', 'green');
  document.documentElement.style.setProperty('--color-chart-dn', 'red');
});

it.each([
  { name: 'rising', bars: RISING, colour: 'green' },
  { name: 'falling', bars: FALLING, colour: 'red' },
])('draws a $name range as a $colour line of closes', ({ bars, colour }) => {
  render(<PriceChart bars={bars} summary="NVDA 1 เดือน" />);
  expect(applySeriesOptions).toHaveBeenLastCalledWith('line-series', { color: colour });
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

it('puts newer bars in the same chart, and colours the line for them', () => {
  const { rerender } = render(<PriceChart bars={RISING} summary="NVDA" />);
  setData.mockClear();
  rerender(<PriceChart bars={[...RISING, bar(3 * DAY, 8)]} summary="NVDA" />);
  expect(createChart).toHaveBeenCalledTimes(1);
  expect(remove).not.toHaveBeenCalled();
  expect(setData).toHaveBeenCalledTimes(1);
  expect(setData).toHaveBeenCalledWith('line-series', [
    { time: DAY, value: 10 },
    { time: 2 * DAY, value: 12 },
    { time: 3 * DAY, value: 8 },
  ]);
  expect(applySeriesOptions).toHaveBeenCalledWith('line-series', { color: 'red' });
});

it('draws once bars arrive, and clears the chart when they go', () => {
  const { rerender } = render(<PriceChart bars={[]} summary="NVDA" />);
  rerender(<PriceChart bars={RISING} summary="NVDA" />);
  expect(createChart).toHaveBeenCalledTimes(1);
  rerender(<PriceChart bars={[]} summary="NVDA" />);
  expect(remove).toHaveBeenCalledTimes(1);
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

it('keeps room after the bars up to a time, shaded too, so the day grows from the left', () => {
  const step = 300;
  const opening = Date.UTC(2026, 11, 11, 14, 30) / 1000;
  const thai = (time: number) => time + 25200;
  const isShaded = (time: number) => time >= opening + 2 * step;
  render(
    <PriceChart
      bars={[bar(opening, 10), bar(opening + step, 11)]}
      isShaded={isShaded}
      room={{ until: opening + 4 * step, step }}
      summary="NVDA"
    />,
  );
  // Two empty slots after the last bar: times with no value, in a series of their own.
  expect(setData).toHaveBeenCalledWith('line-series', [
    { time: thai(opening + 2 * step) },
    { time: thai(opening + 3 * step) },
  ]);
  // The shade covers the room as well as the bars.
  expect(setData).toHaveBeenCalledWith(
    'area-series',
    [opening, opening + step, opening + 2 * step, opening + 3 * step].map((time) =>
      expect.objectContaining({ time: thai(time) }),
    ),
  );
});

it('tells which bar is pointed at, and when none is', () => {
  const onPointBar = jest.fn();
  render(<PriceChart bars={RISING} onPointBar={onPointBar} summary="NVDA" />);
  const [moveCrosshair] = subscribeCrosshairMove.mock.calls[0];
  moveCrosshair({ logical: 1 });
  expect(onPointBar).toHaveBeenLastCalledWith(RISING[1]);
  moveCrosshair({});
  expect(onPointBar).toHaveBeenLastCalledWith(null);
});

it('zooms and resets with buttons, by keyboard too', async () => {
  const user = userEvent.setup();
  const bars = Array.from({ length: 40 }, (_, index) => bar((index + 1) * DAY, 10));
  render(<PriceChart bars={bars} showControls summary="NVDA" />);
  visibleRange = { from: 0, to: 39 };
  await user.click(screen.getByRole('button', { name: 'ซูมเข้า' }));
  expect(setVisibleLogicalRange).toHaveBeenLastCalledWith({ from: 20, to: 39 });
  visibleRange = { from: 20, to: 39 };
  await user.click(screen.getByRole('button', { name: 'ซูมออก' }));
  expect(setVisibleLogicalRange).toHaveBeenLastCalledWith({ from: 0, to: 39 });

  fitContent.mockClear();
  await user.tab();
  await user.tab();
  expect(screen.getByRole('button', { name: 'รีเซ็ตมุมมอง' })).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(fitContent).toHaveBeenCalledTimes(1);
});

it('has no zoom buttons unless asked, or when there is nothing to zoom', () => {
  const { rerender } = render(<PriceChart bars={RISING} summary="NVDA" />);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  rerender(<PriceChart bars={[]} showControls summary="NVDA" />);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

// jsdom has no PointerEvent, so fireEvent would drop pointerType.
const pointerDown = (element: Element, pointerType: string) => {
  const event = new MouseEvent('pointerdown', { bubbles: true });
  Object.defineProperty(event, 'pointerType', { value: pointerType });
  element.dispatchEvent(event);
};

it('zooms with the plain wheel after a click on the chart, until the mouse leaves', () => {
  const { container } = render(<PriceChart bars={RISING} summary="NVDA" />);
  const box = container.querySelector('figure > div')!;
  const chart = jest.mocked(createChart).mock.results[0].value;
  const wheel = () => fireEvent.wheel(box, { deltaY: 100 });

  wheel();
  expect(chart.applyOptions).not.toHaveBeenCalled();
  pointerDown(box, 'mouse');
  wheel();
  expect(chart.applyOptions).toHaveBeenLastCalledWith({ handleScale: { mouseWheel: true } });
  expect(box).toHaveAttribute('data-wheel-zoom');

  fireEvent.pointerLeave(box);
  chart.applyOptions.mockClear();
  wheel();
  expect(chart.applyOptions).not.toHaveBeenCalled();
  expect(box).not.toHaveAttribute('data-wheel-zoom');
});

it('keeps the wheel for the page after a tap with a finger', () => {
  const { container } = render(<PriceChart bars={RISING} summary="NVDA" />);
  const box = container.querySelector('figure > div')!;
  pointerDown(box, 'touch');
  fireEvent.wheel(box, { deltaY: 100 });
  expect(jest.mocked(createChart).mock.results[0].value.applyOptions).not.toHaveBeenCalled();
});

it('draws lines and bands over the price, and changes them without drawing the chart again', () => {
  const ema = {
    key: 'ema',
    points: [
      { time: DAY, value: null },
      { time: 2 * DAY, value: 11 },
    ],
    color: 'primary-700',
    width: 2,
  };
  const average = {
    key: 'avg',
    points: [{ time: 2 * DAY, value: 90 }],
    color: 'secondary-600',
    width: 2,
    dashed: true,
    onVolume: true,
  };
  const band = {
    key: 'bb',
    upper: [{ time: 2 * DAY, value: 12 }],
    lower: [{ time: 2 * DAY, value: 9 }],
    color: 'info-100',
    opacity: 0.5,
  };
  const { rerender } = render(
    <PriceChart bars={RISING} overlays={[ema, average]} bands={[band]} summary="NVDA" />,
  );
  // After the price line: lines on top of it.
  expect(addSeries.mock.calls.map(([kind]) => kind)).toEqual([
    'line-series',
    'line-series',
    'line-series',
    'line-series',
  ]);
  expect(addSeries.mock.calls[1][1]).toMatchObject({ lineWidth: 2, lineStyle: 0 });
  expect(addSeries.mock.calls[2][1]).toMatchObject({ lineStyle: 2, priceScaleId: 'volume' });
  // No history yet: a time without a value, so nothing is drawn there.
  expect(setData).toHaveBeenCalledWith('line-series', [
    { time: DAY },
    { time: 2 * DAY, value: 11 },
  ]);
  // The band's carrier line is hidden; the shading is drawn by the primitive on it.
  expect(addSeries.mock.calls[3][1]).toMatchObject({ lineVisible: false });
  expect(attachPrimitive).toHaveBeenCalledTimes(1);

  addSeries.mockClear();
  rerender(<PriceChart bars={RISING} overlays={[{ ...ema, color: 'error-700' }]} summary="NVDA" />);
  expect(createChart).toHaveBeenCalledTimes(1);
  expect(addSeries).not.toHaveBeenCalled();
  expect(applySeriesOptions).toHaveBeenCalledWith(
    'line-series',
    expect.objectContaining({ lineWidth: 2 }),
  );
  // The average and the band went.
  expect(removeSeries).toHaveBeenCalledTimes(2);
});

it('draws panels under the price, each in its own pane, and rebuilds them only for a new set', () => {
  const points = [
    { time: DAY, value: -1 },
    { time: 2 * DAY, value: 2 },
  ];
  const rsi = {
    key: 'rsi',
    lines: [{ key: 'rsi', points, color: 'primary-700', width: 2 }],
    scale: { min: 0, max: 100 },
    levels: [30, 70],
    band: { from: 30, to: 70, color: 'primary-50' },
  };
  const macd = {
    key: 'macd',
    lines: [
      {
        key: 'histogram',
        points,
        color: 'success-300',
        width: 1,
        histogram: { up: 'success-300', down: 'error-300' },
      },
    ],
  };
  const { rerender } = render(<PriceChart bars={RISING} panels={[rsi, macd]} summary="NVDA" />);
  // Pane 0 is the price; panels go below in order.
  expect(addSeries.mock.calls.slice(1).map(([kind, , pane]) => [kind, pane])).toEqual([
    ['line-series', 1],
    ['histogram-series', 2],
  ]);
  const rsiScale = (
    addSeries.mock.calls[1][1] as { autoscaleInfoProvider: () => unknown }
  ).autoscaleInfoProvider();
  expect(rsiScale).toEqual({ priceRange: { minValue: 0, maxValue: 100 } });
  expect(createPriceLine.mock.calls.map(([line]) => line.price)).toEqual([30, 70]);
  expect(attachPrimitive).toHaveBeenCalledTimes(1);
  expect(setStretchFactor).toHaveBeenCalledWith(3);
  // Columns coloured by sign: no colour in jsdom, but each value gets one.
  expect(setData).toHaveBeenCalledWith('histogram-series', [
    expect.objectContaining({ value: -1, color: expect.any(String) }),
    expect.objectContaining({ value: 2, color: expect.any(String) }),
  ]);

  // New values only: same series.
  addSeries.mockClear();
  rerender(
    <PriceChart
      bars={RISING}
      panels={[{ ...rsi, lines: [{ ...rsi.lines[0], points: [] }] }, macd]}
      summary="NVDA"
    />,
  );
  expect(addSeries).not.toHaveBeenCalled();
  expect(removePane).not.toHaveBeenCalled();

  // A panel less: rebuilt.
  rerender(<PriceChart bars={RISING} panels={[macd]} summary="NVDA" />);
  expect(removePane).toHaveBeenCalled();
  expect(addSeries.mock.calls.map(([kind, , pane]) => [kind, pane])).toEqual([
    ['histogram-series', 1],
  ]);
});

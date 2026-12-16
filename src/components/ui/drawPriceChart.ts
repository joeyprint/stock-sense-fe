import {
  ColorType,
  createChart,
  LineSeries,
  TrackingModeExitMode,
  type UTCTimestamp,
} from 'lightweight-charts';
import {
  addCandles,
  addPriceLine,
  addShade,
  addVolume,
  token,
  type ChartBar,
  type FillSeries,
} from './chartSeries';
import {
  addOverlays,
  addPanels,
  type ChartBand,
  type ChartOverlayLine,
  type ChartPanel,
  type PanelTitle,
} from './chartOverlays';
import { keepView, MIN_VISIBLE_BARS, zoomView } from './chartView';

export type PriceChartOptions = {
  type?: 'line' | 'candle';
  /** Volume columns along the bottom. Needs `volume` on the bars. */
  showVolume?: boolean;
  /** Tag on the price axis with the close of the last bar on screen. */
  showLastPrice?: boolean;
  /** Gray background behind the bars this returns true for. Define it outside the component: a new function redraws the chart. */
  isShaded?: (time: number) => boolean;
  /** The bar under the mouse or a held finger, null when there is none. A new function redraws the chart: pass a state setter. */
  onPointBar?: (bar: ChartBar | null) => void;
  /** The time axis runs on to `until`, a slot every `step` seconds, so bars still to come grow from the left (1D in the session). */
  room?: { until: number; step: number };
};

export type DrawnChart = {
  /** Puts newer bars in the chart already on screen. */
  update: (bars: readonly ChartBar[]) => void;
  /** Lines and bands over the price, without drawing the chart again. */
  setOverlays: (lines: readonly ChartOverlayLine[], bands: readonly ChartBand[]) => void;
  /** Panels under the price, without drawing the chart again. */
  setPanels: (panels: readonly ChartPanel[]) => void;
  /** Name and value in each panel's corner, by panel order: cheap, for the bar under the pointer. */
  setPanelTitles: (titles: readonly PanelTitle[]) => void;
  /** Shows `scale` times as many bars: 0.5 is twice as close. */
  zoom: (scale: number) => void;
  /** Back to the whole range. */
  reset: () => void;
  remove: () => void;
};

const DAY_SECONDS = 86400;
// Thailand is UTC+7 all year.
const THAI_OFFSET_SECONDS = 25200;

/** Draws once. Newer bars of the same stock and range go through `update`. */
export function drawPriceChart(
  element: HTMLElement,
  bars: readonly ChartBar[],
  { type, showVolume, showLastPrice, isShaded, onPointBar, room }: PriceChartOptions,
): DrawnChart {
  // Daily bars are stamped 00:00 UTC of their trading date: moving those would be wrong.
  const intraday = bars.some((bar) => bar.time % DAY_SECONDS !== 0);
  // The library only draws UTC, so intraday times are moved to read as Thai time.
  const time = (bar: { time: number }) =>
    (bar.time + (intraday ? THAI_OFFSET_SECONDS : 0)) as UTCTimestamp;

  const chart = createChart(element, {
    autoSize: true,
    layout: {
      background: { type: ColorType.Solid, color: 'transparent' },
      textColor: token('gray-700'),
      fontFamily: getComputedStyle(element).fontFamily,
      // Panel heights are fixed: dragging the line between them would fight a finger moving the chart.
      panes: { enableResize: false, separatorColor: token('gray-200') },
    },
    // Gregorian years, like the exchange: plain th-TH would show 2569.
    localization: { locale: 'th-TH-u-ca-gregory' },
    grid: { vertLines: { visible: false }, horzLines: { color: token('gray-100') } },
    rightPriceScale: { borderVisible: false },
    timeScale: {
      borderVisible: false,
      timeVisible: intraday,
      secondsVisible: false,
      fixLeftEdge: true,
      fixRightEdge: true,
      lockVisibleTimeRangeOnResize: true,
    },
    // A finger moving up or down scrolls the page, not the chart.
    handleScroll: { vertTouchDrag: false },
    // The price axis always fits the bars on screen, so it is not for dragging.
    handleScale: { axisPressedMouseMove: false, axisDoubleClickReset: false },
    // Otherwise the crosshair stays after a long press, and a finger cannot scroll the page until the next tap.
    trackingMode: { exitMode: TrackingModeExitMode.OnTouchEnd },
  });
  const timeScale = chart.timeScale();

  // Back to front: later series are drawn on top. The shade also covers the room, e.g. after-hours still to come.
  const shade = isShaded && addShade(chart, time, isShaded);
  const series: FillSeries[] = [];
  if (showVolume) series.push(addVolume(chart, time));
  const addPrice = type === 'candle' ? addCandles : addPriceLine;
  series.push(addPrice(chart, time, { showLastPrice, aboveVolume: showVolume }));
  // After the price: lines sit on top of the bars, bands draw themselves underneath.
  const setOverlays = addOverlays(chart, time);
  const { setPanels, setTitles: setPanelTitles } = addPanels(
    chart,
    time,
    getComputedStyle(element).fontFamily,
  );
  // Times with no value: they hold the room on the axis and draw nothing.
  const roomSeries = room && chart.addSeries(LineSeries, { visible: false });

  let drawnBars: readonly ChartBar[] = [];
  // The bars, then the room after them: zooming and "the whole range" count both.
  let slots: readonly { time: number }[] = [];
  const update = (newBars: readonly ChartBar[]) => {
    if (newBars === drawnBars) return;
    const future: { time: number }[] = [];
    const last = newBars.at(-1)?.time ?? Infinity;
    for (let slot = last + (room?.step ?? 0); room && slot < room.until; slot += room.step) {
      future.push({ time: slot });
    }
    const before = timeScale.getVisibleLogicalRange();
    const view = before && keepView(before, slots, [...newBars, ...future]);
    drawnBars = newBars;
    slots = [...newBars, ...future];
    if (shade) shade(slots);
    series.forEach((fill) => fill(newBars));
    roomSeries?.setData(future.map((slot) => ({ time: time(slot) })));
    if (view) timeScale.setVisibleLogicalRange(view);
    else timeScale.fitContent();
  };
  update(bars);

  timeScale.subscribeSizeChange((width) =>
    timeScale.applyOptions({ maxBarSpacing: width / Math.min(MIN_VISIBLE_BARS, slots.length) }),
  );
  const reset = () => timeScale.fitContent();
  chart.subscribeDblClick(reset);

  chart.subscribeCrosshairMove(({ logical }) => onPointBar?.(drawnBars[logical ?? -1] ?? null));

  // The wheel scrolls the page until the chart is clicked, then zooms it until the mouse leaves.
  // Ctrl or ⌘ always zooms, which is also what a trackpad pinch sends.
  let isWheelZoom = false;
  const setWheelZoom = (isOn: boolean) => {
    isWheelZoom = isOn;
    element.toggleAttribute('data-wheel-zoom', isOn);
  };
  const onPointerDown = (event: PointerEvent) =>
    event.pointerType === 'mouse' && setWheelZoom(true);
  const onPointerLeave = () => setWheelZoom(false);
  const onWheel = (event: WheelEvent) => {
    const isZoom = isWheelZoom || event.ctrlKey || event.metaKey;
    const isSideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (!isZoom && !isSideways) return event.stopPropagation();
    chart.applyOptions({ handleScale: { mouseWheel: isZoom } });
  };
  element.addEventListener('wheel', onWheel, { capture: true, passive: true });
  element.addEventListener('pointerdown', onPointerDown, { capture: true });
  element.addEventListener('pointerleave', onPointerLeave);

  return {
    update,
    setOverlays,
    setPanels,
    setPanelTitles,
    zoom: (scale) => {
      const view = timeScale.getVisibleLogicalRange();
      if (view) timeScale.setVisibleLogicalRange(zoomView(view, slots.length, scale));
    },
    reset,
    remove: () => {
      element.removeEventListener('wheel', onWheel, { capture: true });
      element.removeEventListener('pointerdown', onPointerDown, { capture: true });
      element.removeEventListener('pointerleave', onPointerLeave);
      setWheelZoom(false);
      chart.remove();
    },
  };
}

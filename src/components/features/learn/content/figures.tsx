import type { LineStyle } from '@/lib/indicatorCatalog';

// Pictures for the indicator lessons: made-up bars with lines in the chart's own colours.
// Drawn 326 wide, shown at most 420 wide (Hi-fi DLesson), so text stays near the size it is written at.

type Color = LineStyle['color'];
type Bar = { open: number; high: number; low: number; close: number };
type Points = readonly (number | null)[];

const color = (token: Color) => `var(--color-${token})`;
const WIDTH = 326;
const FIGURE = 'mx-auto block w-full max-w-82 xl:max-w-105';

/** Numbers between 0 and 1 that come out the same for the same seed. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** 60 made-up daily bars: up for two thirds, then down and choppier. Same seed, same picture. */
export const TREND_BARS: Bar[] = (() => {
  const random = seeded(5);
  let close = 100;
  return Array.from({ length: 60 }, (_, index) => {
    const open = close;
    // Falls swing harder than climbs, as they do: the ATR lesson shows it.
    const swing = index < 40 ? 1 : 1.8;
    close = open + (random() - 0.5) * 3 * swing + (index < 40 ? 0.7 : -1.6);
    return {
      open,
      close,
      high: Math.max(open, close) + random() * 1.5 * swing,
      low: Math.min(open, close) - random() * 1.5 * swing,
    };
  });
})();

/** Shares traded on each of TREND_BARS: more on big moves, most on the fall. */
export const VOLUMES = (() => {
  const random = seeded(9);
  return TREND_BARS.map(
    (bar, index) =>
      0.6 + Math.abs(bar.close - bar.open) * 0.35 + random() * 0.5 + (index >= 40 ? 0.4 : 0),
  );
})();

/** Plain average over `length` values; none until there are enough. */
export function sma(values: readonly number[], length: number) {
  return values.map((_, index) =>
    index < length - 1
      ? null
      : values.slice(index - length + 1, index + 1).reduce((sum, value) => sum + value, 0) / length,
  );
}

/** VWAP: the average price so far, each bar's typical price weighted by its volume. */
export function vwap(bars: readonly Bar[], volumes: readonly number[]) {
  let traded = 0;
  let shares = 0;
  return bars.map((bar, index) => {
    traded += ((bar.high + bar.low + bar.close) / 3) * volumes[index];
    shares += volumes[index];
    return traded / shares;
  });
}

/** Exponential average, started at the first value. */
export function ema(values: readonly number[], length: number) {
  const weight = 2 / (length + 1);
  let last = values[0];
  return values.map((value) => (last = value * weight + last * (1 - weight)));
}

export const closes = (bars: readonly Bar[]) => bars.map((bar) => bar.close);

/** Average daily range over `length` bars (fewer at the start), counting gaps from the last close. */
export function atr(bars: readonly Bar[], length: number) {
  const ranges = bars.map((bar, index) =>
    index
      ? Math.max(
          bar.high - bar.low,
          Math.abs(bar.high - bars[index - 1].close),
          Math.abs(bar.low - bars[index - 1].close),
        )
      : bar.high - bar.low,
  );
  return ranges.map((_, index) => {
    const recent = ranges.slice(Math.max(0, index - length + 1), index + 1);
    return recent.reduce((sum, range) => sum + range, 0) / recent.length;
  });
}

/** RSI 14: the share of the last 14 days' moves that went up, 0 to 100; none for the first 14 days. */
export function rsi(values: readonly number[]) {
  return values.map((_, index) => {
    if (index < 14) return null;
    const moves = values
      .slice(index - 13, index + 1)
      .map((value, at) => value - values[index - 14 + at]);
    const up = moves.filter((move) => move > 0).reduce((sum, move) => sum + move, 0);
    const down = -moves.filter((move) => move < 0).reduce((sum, move) => sum + move, 0);
    return up + down ? (100 * up) / (up + down) : 50;
  });
}

/** ADX 14: how one-sided the last 14 days' moves were, 0 to 100, averaged again over 14; none for the first 27 days. */
export function adx(bars: readonly Bar[]) {
  const average = (values: readonly number[], index: number) =>
    values.slice(index - 13, index + 1).reduce((sum, value) => sum + value, 0) / 14;
  const ranges = atr(bars, 1);
  const ups = bars.map((bar, index) => {
    const up = index ? bar.high - bars[index - 1].high : 0;
    const down = index ? bars[index - 1].low - bar.low : 0;
    return up > down && up > 0 ? up : 0;
  });
  const downs = bars.map((bar, index) => {
    const up = index ? bar.high - bars[index - 1].high : 0;
    const down = index ? bars[index - 1].low - bar.low : 0;
    return down > up && down > 0 ? down : 0;
  });
  const spread = bars.map((_, index) => {
    if (index < 14) return 0;
    const plus = average(ups, index) / average(ranges, index);
    const minus = average(downs, index) / average(ranges, index);
    return plus + minus ? (100 * Math.abs(plus - minus)) / (plus + minus) : 0;
  });
  return bars.map((_, index) => (index < 27 ? null : average(spread, index)));
}

/** Bollinger 20, 2: the 20-day average and two standard deviations either side; none for the first 19 days. */
export function bollinger(values: readonly number[]) {
  const bands = values.map((_, index) => {
    if (index < 19) return null;
    const recent = values.slice(index - 19, index + 1);
    const middle = recent.reduce((sum, value) => sum + value, 0) / 20;
    const spread = Math.sqrt(recent.reduce((sum, value) => sum + (value - middle) ** 2, 0) / 20);
    return { middle, upper: middle + 2 * spread, lower: middle - 2 * spread };
  });
  return {
    upper: bands.map((band) => band?.upper ?? null),
    middle: bands.map((band) => band?.middle ?? null),
    lower: bands.map((band) => band?.lower ?? null),
  };
}

/** MACD 12, 26, 9: the gap between two averages, its own average, and the difference as bars. */
export function macd(values: readonly number[]) {
  const fast = ema(values, 12);
  const slow = ema(values, 26);
  const line = values.map((_, index) => fast[index] - slow[index]);
  const signal = ema(line, 9);
  return { line, signal, histogram: line.map((value, index) => value - signal[index]) };
}

/** Supertrend 10, 3 as the API computes it, split into its up and down lines. */
export function supertrend(bars: readonly Bar[]) {
  const swing = atr(bars, 10);
  let upper = Infinity;
  let lower = -Infinity;
  let isUp = true;
  const up: (number | null)[] = [];
  const down: (number | null)[] = [];
  bars.forEach((bar, index) => {
    const middle = (bar.high + bar.low) / 2;
    const previous = bars[index - 1]?.close ?? bar.close;
    upper =
      middle + 3 * swing[index] < upper || previous > upper ? middle + 3 * swing[index] : upper;
    lower =
      middle - 3 * swing[index] > lower || previous < lower ? middle - 3 * swing[index] : lower;
    if (isUp && bar.close < lower) isUp = false;
    else if (!isUp && bar.close > upper) isUp = true;
    // Like the API: no line until there are 10 bars to measure the swing on.
    up.push(isUp && index >= 9 ? lower : null);
    down.push(!isUp && index >= 9 ? upper : null);
  });
  return { up, down };
}

export type FigureLine = {
  points: Points;
  color: Color;
  width?: number;
  dash?: [number, number];
  /** Bars from 0 instead of a line: in its colour above 0, red below (MACD, volume). */
  histogram?: boolean;
};

/** Polyline segments, broken where a value is missing. */
function Line({
  points,
  color: token,
  width = 2,
  dash,
  histogram,
  x,
  y,
}: FigureLine & { x: (index: number) => number; y: (value: number) => number }) {
  if (histogram)
    return points.map(
      (value, index) =>
        value !== null && (
          <rect
            key={index}
            x={x(index) - 2}
            y={Math.min(y(value), y(0))}
            width="4"
            height={Math.abs(y(value) - y(0))}
            fill={color(value >= 0 ? token : 'error-300')}
          />
        ),
    );
  const segments: string[][] = [[]];
  points.forEach((value, index) =>
    value === null ? segments.push([]) : segments.at(-1)!.push(`${x(index)},${y(value)}`),
  );
  return segments
    .filter((segment) => segment.length > 1)
    .map((segment) => (
      <polyline
        key={segment[0]}
        points={segment.join(' ')}
        fill="none"
        stroke={color(token)}
        strokeWidth={width}
        strokeDasharray={dash?.join(' ')}
        strokeLinejoin="round"
      />
    ));
}

/** Candles with lines over them. */
export function PriceFigure({
  bars,
  lines,
  fill,
  label,
  height = 170,
}: {
  bars: readonly Bar[];
  lines: FigureLine[];
  /** Shaded between two lines, under the candles (Bollinger). */
  fill?: { upper: Points; lower: Points; color: Color };
  label: string;
  height?: number;
}) {
  const values = [
    ...bars.flatMap((bar) => [bar.high, bar.low]),
    ...lines.flatMap(({ points }) => points.filter((value) => value !== null)),
  ];
  const top = Math.max(...values);
  const bottom = Math.min(...values);
  const step = (WIDTH - 8) / bars.length;
  const x = (index: number) => 4 + index * step + step / 2;
  const y = (value: number) => 8 + ((top - value) / (top - bottom)) * (height - 16);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={label} className={FIGURE}>
      {fill && (
        <polygon
          opacity=".55"
          fill={color(fill.color)}
          points={[
            ...fill.upper.map((value, index) => value !== null && `${x(index)},${y(value)}`),
            ...fill.lower
              .map((value, index) => value !== null && `${x(index)},${y(value)}`)
              .reverse(),
          ]
            .filter(Boolean)
            .join(' ')}
        />
      )}
      {bars.map((bar, index) => {
        const tone = bar.close >= bar.open ? 'chart-up' : 'chart-dn';
        return (
          <g key={index} opacity=".55">
            <line
              x1={x(index)}
              x2={x(index)}
              y1={y(bar.high)}
              y2={y(bar.low)}
              stroke={`var(--color-${tone})`}
            />
            <rect
              x={x(index) - step * 0.3}
              y={y(Math.max(bar.open, bar.close))}
              width={step * 0.6}
              height={Math.max(1, Math.abs(y(bar.open) - y(bar.close)))}
              fill={`var(--color-${tone})`}
            />
          </g>
        );
      })}
      {lines.map((line, index) => (
        <Line key={index} {...line} x={x} y={y} />
      ))}
    </svg>
  );
}

/** A panel under the price: its line, level lines with their numbers, and a shaded band. */
export function PanelFigure({
  lines,
  min,
  max,
  levels,
  band,
  label,
  height = 110,
}: {
  lines: FigureLine[];
  min: number;
  max: number;
  levels: number[];
  band?: { from: number; to: number };
  label: string;
  height?: number;
}) {
  const length = lines[0].points.length;
  const plot = WIDTH - 28;
  const step = (plot - 4) / length;
  const x = (index: number) => 4 + index * step + step / 2;
  const y = (value: number) => 6 + ((max - value) / (max - min)) * (height - 12);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={label} className={FIGURE}>
      <rect x="0" y="0" width={plot} height={height} rx="6" className="fill-gray-50" />
      {band && (
        <rect
          x="0"
          y={y(band.to)}
          width={plot}
          height={y(band.from) - y(band.to)}
          className="fill-primary-50"
        />
      )}
      {levels.map((level) => (
        <g key={level}>
          <line
            x1="0"
            x2={plot}
            y1={y(level)}
            y2={y(level)}
            stroke={color('gray-500')}
            strokeDasharray="4 3"
          />
          <text x={plot + 4} y={y(level) + 4} className="fill-gray-700 text-[11px] tabular-nums">
            {level}
          </text>
        </g>
      ))}
      {lines.map((line, index) => (
        <Line key={index} {...line} x={x} y={y} />
      ))}
    </svg>
  );
}

/** The legend's mark for a line: its colour, width and dash. */
export function LineMark({ color: token, dash }: { color: Color; dash?: boolean }) {
  return (
    <svg width="22" height="22" aria-hidden>
      <line
        x1="2"
        x2="20"
        y1="11"
        y2="11"
        stroke={color(token)}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={dash ? '5 4' : undefined}
      />
    </svg>
  );
}

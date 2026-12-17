import type { LineStyle } from '@/lib/indicatorCatalog';

// Pictures for the indicator lessons: made-up bars with lines in the chart's own colours.
// Drawn 326 wide, shown at most 420 wide (Hi-fi DLesson), so text stays near the size it is written at.

type Color = LineStyle['color'];
type Bar = { open: number; high: number; low: number; close: number };
type Points = readonly (number | null)[];

const color = (token: Color) => `var(--color-${token})`;
const WIDTH = 326;
const FIGURE = 'mx-auto block w-full max-w-82 xl:max-w-105';

/** 60 made-up daily bars: up for two thirds, then down. Same seed, same picture. */
export const TREND_BARS: Bar[] = (() => {
  let state = 5;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  let close = 100;
  return Array.from({ length: 60 }, (_, index) => {
    const open = close;
    close = open + (random() - 0.5) * 3 + (index < 40 ? 0.7 : -1.2);
    return {
      open,
      close,
      high: Math.max(open, close) + random() * 1.5,
      low: Math.min(open, close) - random() * 1.5,
    };
  });
})();

/** Exponential average, started at the first value. */
export function ema(values: readonly number[], length: number) {
  const weight = 2 / (length + 1);
  let last = values[0];
  return values.map((value) => (last = value * weight + last * (1 - weight)));
}

export const closes = (bars: readonly Bar[]) => bars.map((bar) => bar.close);

/** Supertrend 10, 3 as the API computes it, split into its up and down lines. */
export function supertrend(bars: readonly Bar[]) {
  const ranges = bars.map((bar, index) =>
    index
      ? Math.max(
          bar.high - bar.low,
          Math.abs(bar.high - bars[index - 1].close),
          Math.abs(bar.low - bars[index - 1].close),
        )
      : bar.high - bar.low,
  );
  let upper = Infinity;
  let lower = -Infinity;
  let isUp = true;
  const up: (number | null)[] = [];
  const down: (number | null)[] = [];
  bars.forEach((bar, index) => {
    const recent = ranges.slice(Math.max(0, index - 9), index + 1);
    const atr = recent.reduce((sum, range) => sum + range, 0) / recent.length;
    const middle = (bar.high + bar.low) / 2;
    const previous = bars[index - 1]?.close ?? bar.close;
    upper = middle + 3 * atr < upper || previous > upper ? middle + 3 * atr : upper;
    lower = middle - 3 * atr > lower || previous < lower ? middle - 3 * atr : lower;
    if (isUp && bar.close < lower) isUp = false;
    else if (!isUp && bar.close > upper) isUp = true;
    // Like the API: no line until there are 10 bars to measure the swing on.
    up.push(isUp && index >= 9 ? lower : null);
    down.push(!isUp && index >= 9 ? upper : null);
  });
  return { up, down };
}

/** Straight lines between hand-picked points, one value per bar: for panels drawn to match the bars. */
export function sketch(length: number, points: readonly [number, number][]) {
  return Array.from({ length }, (_, index) => {
    const next = points.findIndex(([at]) => at >= index);
    if (next <= 0) return points[Math.max(next, 0)][1];
    const [fromAt, from] = points[next - 1];
    const [toAt, to] = points[next];
    return from + ((to - from) * (index - fromAt)) / (toAt - fromAt);
  });
}

export type FigureLine = { points: Points; color: Color; width?: number; dash?: [number, number] };

/** Polyline segments, broken where a value is missing. */
function Line({
  points,
  color: token,
  width = 2,
  dash,
  x,
  y,
}: FigureLine & { x: (index: number) => number; y: (value: number) => number }) {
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
  label,
  height = 170,
}: {
  bars: readonly Bar[];
  lines: FigureLine[];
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

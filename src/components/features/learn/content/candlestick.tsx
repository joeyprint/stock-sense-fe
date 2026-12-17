import { ChartColumnIcon, ClockIcon, MoonIcon, PointerIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';

/** A green and a red candle, with where open, close, high and low are (Hi-fi Lesson). */
function CandleDiagram() {
  const guide = 'stroke-primary-400 [stroke-dasharray:3_3]';
  const label = 'fill-primary-900 text-small font-bold';
  const marks = (
    x1: number,
    x2: number,
    textX: number,
    anchor: 'start' | 'end',
    rows: [number, string][],
  ) =>
    rows.map(([y, text]) => (
      <g key={text}>
        <line x1={x1} x2={x2} y1={y} y2={y} className={guide} />
        <text x={textX} y={y + 5} textAnchor={anchor} className={label}>
          {text}
        </text>
      </g>
    ));
  return (
    <svg
      viewBox="0 0 326 230"
      role="img"
      aria-label="แท่งเขียว: เปิดล่าง ปิดบน ราคาขึ้น · แท่งแดง: เปิดบน ปิดล่าง ราคาลง · เส้นบนสุดคือราคาสูงสุด เส้นล่างสุดคือราคาต่ำสุด"
      className="mx-auto block w-full max-w-82"
    >
      <line
        x1="97.8"
        x2="97.8"
        y1="26"
        y2="206"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-chart-up"
      />
      <rect x="80.8" y="64" width="34" height="96" rx="3" className="fill-chart-up" />
      {marks(77.8, 31.8, 25.8, 'end', [
        [26, 'สูง'],
        [64, 'ปิด'],
        [160, 'เปิด'],
        [206, 'ต่ำ'],
      ])}
      <line
        x1="228.2"
        x2="228.2"
        y1="20"
        y2="212"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-chart-dn"
      />
      <rect x="211.2" y="58" width="34" height="112" rx="3" className="fill-chart-dn" />
      {marks(248.2, 294.2, 300.2, 'start', [
        [20, 'สูง'],
        [58, 'เปิด'],
        [170, 'ปิด'],
        [212, 'ต่ำ'],
      ])}
    </svg>
  );
}

/** A small candle for a tag: body height and colour as the tag says. */
function Candle({
  className,
  bodyY,
  bodyHeight,
  wick = [2, 30],
}: {
  className: string;
  bodyY: number;
  bodyHeight: number;
  wick?: [number, number];
}) {
  return (
    <svg width="14" height="32" viewBox="0 0 14 32" aria-hidden className={className}>
      <line x1="7" x2="7" y1={wick[0]} y2={wick[1]} stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y={bodyY} width="10" height={bodyHeight} rx="1.5" fill="currentColor" />
    </svg>
  );
}

function Swatch({ className }: { className: string }) {
  return (
    <svg width="22" height="22" aria-hidden>
      <rect x="3" y="3" width="16" height="16" rx="4" className={className} />
    </svg>
  );
}

// A made-up month of daily bars: same seed, same picture.
const SAMPLE = (() => {
  let state = 11;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  let close = 145;
  return Array.from({ length: 30 }, () => {
    const open = close;
    close = open + (random() - 0.47) * 4;
    return {
      open,
      close,
      high: Math.max(open, close) + random() * 2,
      low: Math.min(open, close) - random() * 2,
      volume: 0.3 + random() * 0.7,
    };
  });
})();

/** A small chart drawn like the app's: candles, volume under them, prices at the right (Hi-fi Lesson, part 3). */
function SampleChartSvg({
  width,
  height,
  className,
}: {
  width: number;
  height: number;
  className: string;
}) {
  const plot = width - 46; // room for the prices at the right
  const step = plot / SAMPLE.length;
  const volumeTop = height - 48;
  const top = Math.max(...SAMPLE.map((bar) => bar.high));
  const bottom = Math.min(...SAMPLE.map((bar) => bar.low));
  const y = (price: number) => 24 + ((top - price) / (top - bottom)) * (volumeTop - 30);
  const grid = [0.15, 0.5, 0.85].map((share) => bottom + (top - bottom) * (1 - share));
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label="ตัวอย่างกราฟแท่งเทียนในแอป"
      className={className}
    >
      {grid.map((price) => (
        <g key={price}>
          <line x1="0" x2={plot} y1={y(price)} y2={y(price)} className="stroke-gray-100" />
          <text x={plot + 6} y={y(price) + 4} className="fill-gray-700 text-[10px] tabular-nums">
            {Math.round(price)}
          </text>
        </g>
      ))}
      {SAMPLE.map((bar, index) => {
        const x = index * step + step * 0.2;
        const barWidth = step * 0.62;
        const isUp = bar.close >= bar.open;
        return (
          <g key={index}>
            <rect
              x={x}
              y={height - 18 - bar.volume * 30}
              width={barWidth}
              height={bar.volume * 30}
              opacity=".7"
              className={isUp ? 'fill-success-300' : 'fill-error-300'}
            />
            <line
              x1={x + barWidth / 2}
              x2={x + barWidth / 2}
              y1={y(bar.high)}
              y2={y(bar.low)}
              className={isUp ? 'stroke-chart-up' : 'stroke-chart-dn'}
            />
            <rect
              x={x}
              y={y(Math.max(bar.open, bar.close))}
              width={barWidth}
              height={Math.max(1, Math.abs(y(bar.open) - y(bar.close)))}
              className={isUp ? 'fill-chart-up' : 'fill-chart-dn'}
            />
          </g>
        );
      })}
    </svg>
  );
}

// Drawn at the board's two sizes so the text stays 10px; CSS shows the one that fits.
function SampleChart() {
  return (
    <div className="relative overflow-hidden">
      <SampleChartSvg width={326} height={160} className="block max-w-full md:hidden" />
      <SampleChartSvg width={660} height={190} className="hidden max-w-full md:block" />
      <span aria-hidden className="absolute top-0 right-1 text-cap text-muted-foreground">
        แท่งละ 1 วัน
      </span>
    </div>
  );
}

// Words from the Hi-fi board (Joey 17 ธ.ค.).
export const candlestick: LessonContent = {
  intro:
    'แท่งเทียน 1 แท่งเล่าเรื่องราคาในช่วงเวลาหนึ่ง เช่น 1 วัน ว่าเปิดที่เท่าไร ปิดที่เท่าไร และระหว่างนั้นขึ้นไปสูงสุดหรือลงไปต่ำสุดแค่ไหน',
  minutes: 2,
  look: {
    figure: <CandleDiagram />,
    legend: [
      {
        mark: (
          <svg width="22" height="22" aria-hidden>
            <rect x="5" y="4" width="12" height="14" rx="2" className="fill-primary-700" />
          </svg>
        ),
        term: 'ตัวแท่ง',
        text: 'ช่วงระหว่างราคาเปิดกับราคาปิด',
      },
      {
        mark: (
          <svg width="22" height="22" aria-hidden>
            <line x1="11" x2="11" y1="1" y2="21" strokeWidth="2" className="stroke-primary-700" />
            <rect x="7" y="8" width="8" height="6" rx="1" className="fill-primary-200" />
          </svg>
        ),
        term: 'ไส้เทียน',
        text: 'เส้นบนและล่าง คือราคาสูงสุดและต่ำสุดในช่วงนั้น',
      },
      {
        mark: <Swatch className="fill-chart-up" />,
        term: 'สีเขียว',
        text: 'ปิดสูงกว่าเปิด ราคาขึ้นในช่วงนั้น',
      },
      {
        mark: <Swatch className="fill-chart-dn" />,
        term: 'สีแดง',
        text: 'ปิดต่ำกว่าเปิด ราคาลงในช่วงนั้น',
      },
    ],
  },
  read: [
    {
      tone: 'up',
      mark: <Candle className="text-chart-up" bodyY={6} bodyHeight={20} />,
      tag: 'เขียวยาว',
      text: 'ฝั่งซื้อคุมเกมทั้งช่วง ราคาขึ้นแรง',
    },
    {
      tone: 'dn',
      mark: <Candle className="text-chart-dn" bodyY={6} bodyHeight={20} />,
      tag: 'แดงยาว',
      text: 'ฝั่งขายคุมเกม ราคาลงแรง',
    },
    {
      tone: 'hold',
      mark: <Candle className="text-chart-up" bodyY={13} bodyHeight={2} wick={[1, 31]} />,
      tag: 'ไส้ยาว ตัวสั้น',
      text: 'ราคาวิ่งไปไกลแต่ถูกดึงกลับ ตลาดยังตัดสินใจไม่ได้',
    },
    {
      tone: 'plain',
      mark: <Candle className="text-primary-700" bodyY={16} bodyHeight={1.2} wick={[6, 26]} />,
      tag: 'ตัวบางมาก',
      text: 'เปิดกับปิดใกล้กัน ซื้อขายสูสี ตลาดลังเล',
    },
  ],
  inApp: {
    tryStock: 'NVDA',
    chart: <SampleChart />,
    tips: [
      {
        icon: ClockIcon,
        text: 'แท่งละกี่นาทีหรือกี่วัน ดูมุมขวาบนของกราฟ: 1H แท่งละ 1 นาที · 1D แท่งละ 5 นาที · ช่วงอื่นแท่งละ 1 วัน',
      },
      { icon: PointerIcon, text: 'แตะค้างบนมือถือ หรือชี้เมาส์ที่แท่ง เพื่อดูราคาเปิด สูง ต่ำ ปิด' },
      {
        icon: ChartColumnIcon,
        text: 'แท่งเล็กใต้กราฟคือ Volume จำนวนหุ้นที่ซื้อขายในแท่งนั้น สีตามแท่งราคา',
      },
      {
        icon: MoonIcon,
        text: 'ช่วง 1D พื้นสีเทาคือก่อนตลาดเปิดและหลังตลาดปิด คนซื้อขายน้อย ราคากระโดดง่าย',
      },
    ],
  },
  caution: [
    'แท่งเดียวบอกอะไรได้น้อย ต้องดูหลายแท่งต่อกัน บทถัดไปเรื่อง EMA ช่วยตรงนี้',
    // Hi-fi reads "วันที่หัวหน้าเป็น +%", a slip in the draft.
    'สีแท่งเทียบกับราคาเปิดของแท่งตัวเอง ไม่ได้เทียบกับเมื่อวาน วันที่ราคาบวกก็อาจเป็นแท่งแดงได้ ถ้าเปิดสูงแล้วไหลลง',
  ],
};

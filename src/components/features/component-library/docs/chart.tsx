import { PriceChart } from '@/components/ui/PriceChart';
import { ExtendedHoursDemo } from '../components/demos/ExtendedHoursDemo';
import { PriceChartDemo } from '../components/demos/PriceChartDemo';
import { sampleBars, sampleOverlays, samplePanels } from '../components/demos/sampleBars';

const PANEL_TITLES = [
  { label: 'แรง', value: '43.02' },
  { label: 'ส่วนต่าง', value: '−1.25' },
];
import { chartProps, chartSpec } from './chartSpec';
import type { ComponentDocData } from './types';

const TILE_CHART = 'h-28 lg:h-28';
const YEAR = sampleBars('1Y');

// Content of Hi-fi "Docs · Chart". Hi-fi has no States section; indicator styles are J8 · สเปก.
export const chartDoc: ComponentDocData = {
  name: 'Chart',
  summary: 'กราฟราคาหุ้นพร้อมเลือกช่วงเวลา ใช้ TradingView Lightweight Charts v5 และใช้สีจาก token',
  hero: <PriceChartDemo />,
  anatomy: {
    preview: <PriceChartDemo compact />,
    parts: [
      { title: 'ราคาล่าสุด + เปลี่ยนแปลง', detail: 'หัวการ์ด · Price change' },
      { title: 'เส้นราคา', detail: '2px · chart-up / chart-dn ตามทิศของช่วง' },
      { title: 'ช่วงเวลา', detail: 'Segmented 1H–YTD (ตาม API)' },
    ],
  },
  variants: [
    {
      title: 'เส้น',
      caption: 'ค่าเริ่มต้น',
      preview: <PriceChart bars={sampleBars('1M')} summary="ตัวอย่าง ขึ้น" className={TILE_CHART} />,
    },
    {
      title: 'ช่วงลง',
      caption: 'สีตามทิศ',
      preview: (
        <PriceChart bars={sampleBars('1M', -1, 11)} summary="ตัวอย่าง ลง" className={TILE_CHART} />
      ),
    },
    {
      title: 'แท่งเทียน',
      caption: 'type="candle" · ใช้ในหน้า Stock',
      preview: (
        <PriceChart
          bars={sampleBars('1M')}
          type="candle"
          summary="ตัวอย่าง แท่งเทียน"
          className={TILE_CHART}
        />
      ),
    },
    {
      title: 'Volume + ราคาล่าสุด',
      caption: 'showVolume showLastPrice',
      preview: (
        <PriceChart
          bars={sampleBars('1M')}
          type="candle"
          showVolume
          showLastPrice
          summary="ตัวอย่าง volume"
          className={TILE_CHART}
        />
      ),
    },
    {
      title: 'นอกเวลาตลาด',
      caption: 'isShaded · พื้นเทาคือก่อนเปิดและหลังปิด',
      preview: <ExtendedHoursDemo className={TILE_CHART} />,
    },
    {
      title: 'เส้นทับราคา',
      caption: 'overlays · bands · ใช้วาด Indicator',
      preview: (
        <PriceChart
          bars={YEAR}
          type="candle"
          {...sampleOverlays(YEAR)}
          summary="ตัวอย่าง เส้นทับราคา"
          className={TILE_CHART}
        />
      ),
    },
    {
      title: 'แผงใต้กราฟ',
      caption: 'panels · panelTitles · แต่ละแผงสูง ¼ ของกราฟราคา · ใช้วาด RSI, MACD',
      preview: (
        <PriceChart
          bars={YEAR}
          type="candle"
          panels={samplePanels(YEAR)}
          panelTitles={PANEL_TITLES}
          summary="ตัวอย่าง แผงใต้กราฟ"
          className="h-48 lg:h-48"
        />
      ),
    },
    {
      title: 'ปุ่มซูม',
      caption: 'showControls · ใช้ในหน้า Stock',
      preview: (
        <PriceChart
          bars={sampleBars('1Y')}
          showControls
          summary="ตัวอย่าง ปุ่มซูม"
          className="h-40 lg:h-40"
        />
      ),
    },
  ],
  spec: chartSpec,
  usage: [
    {
      good: true,
      text: 'ใช้สีตามทิศทางของช่วงเวลาที่เลือก',
      preview: <PriceChart bars={sampleBars('1M')} summary="ตัวอย่าง" className={TILE_CHART} />,
    },
    {
      good: false,
      text: 'ใส่หลาย indicator พร้อมกันจนอ่านไม่ออก',
      preview: (
        <svg viewBox="0 0 160 60" className="h-20 w-48" aria-hidden fill="none" strokeWidth="2">
          <path d="M0 50 L30 40 L60 44 L90 28 L120 32 L160 12" className="stroke-chart-up" />
          <path d="M0 20 L160 45" className="stroke-info-400" />
          <path d="M0 42 L40 30 L80 36 L120 22 L160 26" className="stroke-secondary-500" />
          <path d="M0 35 L50 38 L100 30 L160 34" className="stroke-warning-500" />
        </svg>
      ),
    },
  ],
  a11y: [
    'มีข้อความสรุปให้ screen reader (figcaption) เช่น "NVDA ช่วง 1M ขึ้น 2.14%"',
    'ซูมด้วยคีย์บอร์ดได้ผ่านปุ่มใต้กราฟ (showControls)',
    'เปลี่ยนช่วงด้วย Segmented ซึ่งใช้ลูกศรซ้ายขวาได้',
    'tooltip แสดงทั้งตัวเลขและวันที่ (crosshair ของ Lightweight Charts)',
  ],
  props: chartProps,
  code: '<PriceChart bars={candles.bars} type="candle" summary="NVDA 1 เดือน ขึ้น 2.14%" />',
  related: ['Segmented control', 'Price change'],
  prev: 'List row',
  next: 'Insight card',
};

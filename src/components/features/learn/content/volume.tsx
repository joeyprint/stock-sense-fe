import { CalendarDaysIcon, ChartColumnIcon, PointerIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { LineMark, PanelFigure, PriceFigure, sma, TREND_BARS, VOLUMES } from './figures';

const isUp = (index: number) => TREND_BARS[index].close >= TREND_BARS[index].open;
const top = Math.max(...VOLUMES) * 1.1;

// shortcut: Joey checks these words in the PR; the Hi-fi has no Volume lesson.
export const volume: LessonContent = {
  intro:
    'แท่งเล็กใต้กราฟคือจำนวนหุ้นที่ซื้อขายในแต่ละแท่ง เส้นเฉลี่ย 20 วันบอกว่าปกติซื้อขายกันเท่าไร ใช้ดูว่าวันนี้คนสนใจหุ้นตัวนี้มากกว่าปกติไหม',
  minutes: 2,
  look: {
    figure: (
      <div className="flex flex-col gap-2">
        <PriceFigure
          bars={TREND_BARS}
          lines={[]}
          height={110}
          label="ราคาตัวอย่าง: ขึ้นต่อเนื่อง แล้วร่วงลง"
        />
        <PanelFigure
          lines={[
            {
              points: VOLUMES.map((value, index) => (isUp(index) ? value : null)),
              color: 'success-300',
              histogram: true,
            },
            {
              points: VOLUMES.map((value, index) => (isUp(index) ? null : value)),
              color: 'error-300',
              histogram: true,
            },
            { points: sma(VOLUMES, 20), color: 'secondary-600' },
          ]}
          min={0}
          max={top}
          levels={[]}
          label="Volume ของราคาเดียวกัน: แท่งส่วนใหญ่อยู่แถวเส้นเฉลี่ยตอนราคาขึ้น แล้วสูงเกินเส้นเฉลี่ยตอนราคาร่วง"
        />
      </div>
    ),
    legend: [
      {
        mark: (
          <svg width="22" height="22" aria-hidden>
            <rect x="4" y="6" width="5" height="12" className="fill-success-300" />
            <rect x="13" y="10" width="5" height="8" className="fill-error-300" />
          </svg>
        ),
        term: 'แท่ง Volume',
        text: 'สีตามแท่งราคา เขียวคือแท่งที่ปิดสูงกว่าเปิด',
      },
      { mark: <LineMark color="secondary-600" />, term: 'เส้นเฉลี่ย 20 วัน', text: 'ระดับปกติของหุ้นตัวนี้' },
    ],
  },
  read: [
    { tone: 'plain', tag: 'Volume สูง', text: 'ซื้อขายกันมากกว่าเส้นเฉลี่ย ราคาที่ขยับวันนั้นมีคนเล่นจริง' },
    { tone: 'hold', tag: 'Volume ต่ำ', text: 'คนเล่นน้อย ราคาที่ขยับอาจไม่ยืน' },
    { tone: 'up', tag: 'ขึ้น + Vol สูง', text: 'คนเข้ามาซื้อจริง ขาขึ้นน่าเชื่อกว่า' },
    { tone: 'dn', tag: 'ลง + Vol สูง', text: 'คนเทขายจริง ขาลงน่าเชื่อกว่า' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: ChartColumnIcon,
        text: 'แท่ง Volume อยู่ใต้กราฟราคาเสมอ ส่วนเส้นเฉลี่ย 20 วัน เปิดได้จากปุ่ม Indicator (เลือก Volume) วาดทับบนแท่ง ไม่เพิ่มแผง',
      },
      { icon: PointerIcon, text: 'ชี้หรือแตะที่แท่ง จะเห็นตัวเลข Volume ของแท่งนั้นมุมบนของกราฟ' },
      { icon: CalendarDaysIcon, text: 'เส้นเฉลี่ยคิดจากแท่งรายวัน ขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
    ],
  },
  caution: [
    'Volume บอกว่าคนสนใจแค่ไหน ไม่บอกทิศ ต้องดูว่าราคาขึ้นหรือลงประกอบ',
    'ช่วงก่อนตลาดเปิดและหลังตลาดปิด Volume น้อยกว่าปกติมาก อย่าเทียบกับช่วงตลาดเปิด',
  ],
};

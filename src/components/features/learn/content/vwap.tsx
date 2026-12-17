import { ClockIcon, RotateCcwIcon, SlidersHorizontalIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { LineMark, PriceFigure, TREND_BARS, VOLUMES, vwap as averagePrice } from './figures';

// shortcut: Joey checks these words in the PR; the Hi-fi has no VWAP lesson.
export const vwap: LessonContent = {
  intro: 'ราคาเฉลี่ยของวันนี้ ถ่วงด้วยจำนวนหุ้นที่ซื้อขายในแต่ละช่วง ช่วงที่มีคนซื้อขายเยอะมีน้ำหนักมาก และเริ่มนับใหม่ทุกวัน',
  minutes: 2,
  look: {
    figure: (
      <PriceFigure
        bars={TREND_BARS}
        lines={[
          { points: averagePrice(TREND_BARS, VOLUMES), color: 'secondary-700', dash: [5, 3] },
        ]}
        label="ตัวอย่างหนึ่งวัน แท่งละ 5 นาที: ราคาอยู่เหนือ VWAP ช่วงเช้า แล้วหลุดลงใต้ VWAP ช่วงบ่าย"
      />
    ),
    legend: [
      {
        mark: <LineMark color="secondary-700" dash />,
        term: 'เส้น VWAP',
        text: 'ราคาเฉลี่ยของวันนี้ ถ่วงด้วย Volume',
      },
      {
        mark: <RotateCcwIcon aria-hidden className="size-5.5 text-primary-700" />,
        term: 'เริ่มใหม่ทุกวัน',
        text: 'เส้นเริ่มที่ราคาแท่งแรกของวัน แล้วนิ่งขึ้นเรื่อยๆ ตามเวลา',
      },
    ],
  },
  read: [
    { tone: 'up', tag: 'เหนือ VWAP', text: 'คนที่ซื้อวันนี้ส่วนใหญ่กำไร ฝั่งซื้อคุมเกมของวัน' },
    { tone: 'dn', tag: 'ใต้ VWAP', text: 'คนที่ซื้อวันนี้ส่วนใหญ่ขาดทุน ฝั่งขายคุมเกมของวัน' },
    { tone: 'hold', tag: 'วนรอบเส้น', text: 'ยังไม่มีฝั่งไหนคุม ตลาดรอดูทาง' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: SlidersHorizontalIcon,
        text: 'เลือก VWAP จากปุ่ม Indicator เป็นเส้นประสีส้มบนกราฟราคา',
      },
      {
        icon: ClockIcon,
        text: 'VWAP เป็นค่าของวันต่อวัน จึงขึ้นในช่วง 1D แท่งละ 5 นาที ช่วง 1H จะตามมา',
      },
    ],
  },
  caution: [
    'ช่วงเช้าข้อมูลยังน้อย เส้นแกว่งตามราคามาก จะนิ่งและใช้ได้ดีขึ้นเมื่อผ่านไปสักพัก',
    'VWAP ดูได้แค่ภายในวัน ไม่บอกแนวโน้มหลายวัน ใช้ EMA แทน',
  ],
};

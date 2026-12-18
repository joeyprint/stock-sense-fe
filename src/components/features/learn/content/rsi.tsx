import { CalendarDaysIcon, ListChecksIcon, PanelBottomIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { closes, LineMark, PanelFigure, PriceFigure, rsi as strength, TREND_BARS } from './figures';

const RSI = strength(closes(TREND_BARS));

// shortcut: Joey checks these words in the PR; the intro, zones and their colours are the Hi-fi Help board's.
export const rsi: LessonContent = {
  intro:
    'บอกว่าตอนนี้คนแห่ซื้อหรือแห่ขายหุ้นตัวนี้มากเกินไปหรือยัง ค่าอยู่ระหว่าง 0 ถึง 100 ดูจากแรงขึ้นเทียบกับแรงลงในช่วง 14 วัน',
  minutes: 2,
  look: {
    figure: (
      <div className="flex flex-col gap-2">
        <PriceFigure
          bars={TREND_BARS}
          lines={[]}
          height={110}
          label="ราคาตัวอย่าง: ขึ้นต่อเนื่อง แล้วกลับลง"
        />
        <PanelFigure
          lines={[{ points: RSI, color: 'primary-700' }]}
          min={0}
          max={100}
          levels={[30, 70]}
          band={{ from: 30, to: 70 }}
          label="RSI ของราคาเดียวกัน: ขึ้นเกิน 70 ตอนราคาพุ่ง แล้วลงต่ำกว่า 30 หลังราคาร่วง"
        />
      </div>
    ),
    legend: [
      {
        mark: <LineMark color="primary-700" />,
        term: 'เส้น RSI',
        text: 'ยิ่งสูง ช่วงนี้แรงซื้อยิ่งชนะแรงขาย',
      },
      {
        mark: <LineMark color="gray-500" dash />,
        term: 'เส้น 70 และ 30',
        text: 'เส้นแบ่งโซนร้อนกับโซนเย็น',
      },
      {
        mark: (
          <svg width="22" height="22" aria-hidden>
            <rect
              x="3"
              y="3"
              width="16"
              height="16"
              rx="4"
              className="fill-primary-50 stroke-primary-200"
            />
          </svg>
        ),
        term: 'แถบกลาง 30–70',
        text: 'โซนปกติ ส่วนใหญ่ RSI อยู่ในนี้',
      },
    ],
  },
  read: [
    { tone: 'dn', tag: 'เกิน 70', text: 'ซื้อกันร้อนเกินไป ระวังราคาย่อ' },
    { tone: 'plain', tag: '30 ถึง 70', text: 'กลางๆ ยังไม่ร้อนหรือเย็นเกินไป' },
    { tone: 'up', tag: 'ต่ำกว่า 30', text: 'ขายกันมากเกินไป อาจใกล้เด้ง' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: PanelBottomIcon,
        text: 'เลือก RSI จากปุ่ม Indicator ขึ้นเป็นแผงแยกใต้กราฟ สเกล 0–100 มีเส้น 30 กับ 70 และแถบกลาง',
      },
      { icon: CalendarDaysIcon, text: 'คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
      { icon: ListChecksIcon, text: 'การ์ดสัญญาณรวมใช้ RSI ด้วย เช่น "RSI รายสัปดาห์ 63 ใกล้โซนร้อน"' },
    ],
  },
  caution: [
    'ตอนขาขึ้นแรง RSI อยู่เหนือ 70 ได้นานหลายสัปดาห์ เกิน 70 ไม่ได้แปลว่าต้องลงทันที',
    'ต่ำกว่า 30 ก็ลงต่อได้ ดูแนวโน้มจาก EMA หรือ Supertrend ประกอบเสมอ',
  ],
};

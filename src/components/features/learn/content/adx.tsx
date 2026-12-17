import { CalendarDaysIcon, ListChecksIcon, PanelBottomIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { LineMark, PanelFigure, PriceFigure, sketch, TREND_BARS } from './figures';

// Drawn by hand to match the bars: strong while they climb, weak at the turn, rising again on the way down.
const ADX = sketch(TREND_BARS.length, [
  [0, 14],
  [12, 20],
  [32, 38],
  [44, 21],
  [59, 31],
]);

// shortcut: Joey checks these words in the PR; the Hi-fi only has lesson 0.
export const adx: LessonContent = {
  intro:
    'บอกว่าแนวโน้มตอนนี้แรงแค่ไหน ค่าอยู่ระหว่าง 0 ถึง 100 แต่ไม่บอกว่าขึ้นหรือลง ทิศทางต้องดูจาก EMA หรือ Supertrend',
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
          lines={[{ points: ADX, color: 'primary-700' }]}
          min={0}
          max={50}
          levels={[25]}
          label="ADX ของราคาเดียวกัน: สูงกว่า 25 ตอนราคาขึ้นต่อเนื่อง ลดลงตอนราคาเลี้ยว แล้วสูงขึ้นอีกตอนราคาลงต่อเนื่อง"
        />
      </div>
    ),
    legend: [
      {
        mark: <LineMark color="primary-700" />,
        term: 'เส้น ADX',
        text: 'ยิ่งสูง แนวโน้มยิ่งแรง ไม่ว่าจะขาขึ้นหรือขาลง',
      },
      {
        mark: <LineMark color="gray-500" dash />,
        term: 'เส้น 25',
        text: 'เหนือ 25 ถือว่าแนวโน้มชัด ต่ำกว่า 25 แนวโน้มอ่อนหรือตลาดออกข้าง',
      },
    ],
  },
  read: [
    { tone: 'plain', tag: 'เกิน 25', text: 'แนวโน้มชัด สัญญาณจาก EMA หรือ Supertrend น่าเชื่อขึ้น' },
    { tone: 'hold', tag: 'ต่ำกว่า 25', text: 'แนวโน้มอ่อนหรือออกข้าง สัญญาณตามแนวโน้มหลอกง่าย' },
    { tone: 'plain', tag: 'เส้นหันลง', text: 'แนวโน้มเดิมเริ่มแผ่ว ยังไม่ได้แปลว่าจะกลับทิศ' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: PanelBottomIcon,
        text: 'เลือก ADX จากปุ่ม Indicator จะขึ้นเป็นแผงแยกใต้กราฟราคา มีเส้น 25 ให้เทียบ มุมแผงบอกค่าของแท่งที่ชี้อยู่',
      },
      { icon: CalendarDaysIcon, text: 'คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
      { icon: ListChecksIcon, text: 'การ์ดสัญญาณรวมใช้ ADX บอกว่าแนวโน้มตอนนี้แรงหรืออ่อน' },
    ],
  },
  caution: [
    'ADX สูงได้ทั้งตอนราคาพุ่งแรงและตอนร่วงแรง อย่าอ่านว่าเป็นสัญญาณซื้อ',
    'ADX ปรับตัวช้า แนวโน้มเปลี่ยนไปแล้ว เส้นอาจยังสูงอยู่อีกหลายวัน',
  ],
};

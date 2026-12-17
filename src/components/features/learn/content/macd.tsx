import { CalendarDaysIcon, ListChecksIcon, PanelBottomIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import {
  closes,
  LineMark,
  macd as macdLines,
  PanelFigure,
  PriceFigure,
  TREND_BARS,
} from './figures';

const { line, signal, histogram } = macdLines(closes(TREND_BARS));
const reach = Math.max(...line.map(Math.abs), ...signal.map(Math.abs)) * 1.1;

// shortcut: Joey checks these words in the PR; the Hi-fi only has lesson 0.
export const macd: LessonContent = {
  intro: 'ดูว่าแรงส่งของราคากำลังเร่งหรือแผ่ว จากระยะห่างของเส้นค่าเฉลี่ยเร็วกับเส้นช้า ยิ่งห่างกันมากขึ้น แรงส่งยิ่งเร่ง',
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
          lines={[
            { points: histogram, color: 'success-300', histogram: true },
            { points: line, color: 'primary-700' },
            { points: signal, color: 'secondary-600' },
          ]}
          min={-reach}
          max={reach}
          levels={[0]}
          label="MACD ของราคาเดียวกัน: อยู่เหนือ 0 ตอนราคาขึ้น แท่งสั้นลงก่อนยอด แล้วตัดลงใต้เส้น signal เมื่อราคาเลี้ยวลง"
        />
      </div>
    ),
    legend: [
      {
        mark: <LineMark color="primary-700" />,
        term: 'เส้น MACD',
        text: 'ระยะห่างของ EMA 12 กับ EMA 26 เหนือ 0 คือเส้นเร็วอยู่เหนือเส้นช้า',
      },
      {
        mark: <LineMark color="secondary-600" />,
        term: 'เส้น signal',
        text: 'ค่าเฉลี่ย 9 วันของ MACD ใช้ดูจังหวะตัด',
      },
      {
        mark: (
          <svg width="22" height="22" aria-hidden>
            <rect x="4" y="4" width="5" height="9" className="fill-success-300" />
            <rect x="13" y="11" width="5" height="7" className="fill-error-300" />
          </svg>
        ),
        term: 'แท่ง histogram',
        text: 'MACD ลบ signal แท่งยาวขึ้นคือแรงส่งเร่ง สั้นลงคือแผ่ว',
      },
    ],
  },
  read: [
    { tone: 'up', tag: 'ตัดขึ้น', text: 'MACD ตัดขึ้นเหนือ signal แรงส่งขาขึ้นเริ่มมา' },
    { tone: 'dn', tag: 'ตัดลง', text: 'MACD ตัดลงใต้ signal แรงส่งขาลงเริ่มมา' },
    { tone: 'hold', tag: 'แท่งสั้นลง', text: 'แรงส่งเดิมเริ่มแผ่ว มักเห็นก่อนเส้นตัดกัน' },
    { tone: 'plain', tag: 'เหนือหรือใต้ 0', text: 'เหนือ 0 ภาพรวมยังขาขึ้น ใต้ 0 ภาพรวมขาลง' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: PanelBottomIcon,
        text: 'เลือก MACD จากปุ่ม Indicator ขึ้นเป็นแผงแยกใต้กราฟ แท่งสีเดียวกับแท่ง Volume',
      },
      { icon: CalendarDaysIcon, text: 'คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
      {
        icon: ListChecksIcon,
        text: 'การ์ดสัญญาณรวมบอกจังหวะตัด เช่น "MACD ตัดเส้น signal ขึ้นเมื่อ 2 วันก่อน"',
      },
    ],
  },
  caution: [
    'MACD สร้างจากเส้นค่าเฉลี่ย จึงช้ากว่าราคา จุดตัดมักมาหลังราคาเลี้ยวไปแล้ว',
    'ตลาดออกข้าง เส้นตัดกันไปมาบ่อยและหลอกได้ ดู ADX ว่าแนวโน้มแรงพอไหม',
  ],
};

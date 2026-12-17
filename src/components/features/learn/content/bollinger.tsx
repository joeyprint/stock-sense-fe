import { CalendarDaysIcon, SlidersHorizontalIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { bollinger as bands, closes, LineMark, PriceFigure, TREND_BARS } from './figures';

const { upper, middle, lower } = bands(closes(TREND_BARS));

// shortcut: Joey checks these words in the PR; the Hi-fi only has lesson 0.
export const bollinger: LessonContent = {
  intro: 'กรอบบนและล่างรอบเส้นค่าเฉลี่ย 20 วัน กว้างหรือแคบตามความแกว่งของราคา ราคาส่วนใหญ่วิ่งอยู่ในกรอบนี้',
  minutes: 2,
  look: {
    figure: (
      <PriceFigure
        bars={TREND_BARS}
        fill={{ upper, lower, color: 'info-100' }}
        lines={[
          { points: upper, color: 'info-600', width: 1.5 },
          { points: middle, color: 'info-600', width: 1.5, dash: [4, 3] },
          { points: lower, color: 'info-600', width: 1.5 },
        ]}
        label="ตัวอย่าง: ราคาเกาะกรอบบนตอนขึ้นแรง กรอบแคบลงตอนราคาพัก แล้วกว้างออกเมื่อราคาร่วงลงแตะกรอบล่าง"
      />
    ),
    legend: [
      { mark: <LineMark color="info-600" dash />, term: 'เส้นกลาง', text: 'ค่าเฉลี่ย 20 วัน' },
      {
        mark: <LineMark color="info-600" />,
        term: 'กรอบบนและล่าง',
        text: 'ห่างจากเส้นกลาง 2 เท่าของความแกว่งช่วง 20 วัน',
      },
      {
        mark: (
          <svg width="22" height="22" aria-hidden>
            <rect x="3" y="3" width="16" height="16" rx="4" className="fill-info-100" />
          </svg>
        ),
        term: 'กรอบกว้างหรือแคบ',
        text: 'กว้างคือแกว่งแรง แคบคือตลาดเงียบ',
      },
    ],
  },
  read: [
    {
      tone: 'hold',
      tag: 'แตะกรอบบน',
      text: 'ราคาขึ้นมาไกลจากค่าเฉลี่ย ระวังย่อ แต่ขาขึ้นแรงก็เกาะกรอบบนไปได้',
    },
    {
      tone: 'hold',
      tag: 'แตะกรอบล่าง',
      text: 'ราคาลงมาไกลจากค่าเฉลี่ย อาจเด้ง แต่ขาลงแรงก็เกาะกรอบล่างได้',
    },
    { tone: 'plain', tag: 'กรอบบีบแคบ', text: 'ตลาดเงียบ มักเป็นช่วงพักก่อนราคาวิ่งแรงทางใดทางหนึ่ง' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: SlidersHorizontalIcon,
        text: 'เลือก Bollinger จากปุ่ม Indicator ขึ้นเป็นกรอบสีฟ้าบนกราฟราคา',
      },
      { icon: CalendarDaysIcon, text: 'คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
    ],
  },
  caution: [
    'แตะกรอบไม่ใช่สัญญาณซื้อขายในตัว ดูแนวโน้มจาก EMA หรือ Supertrend ประกอบ',
    'กรอบบีบแคบไม่บอกทิศ ราคาอาจหลุดขึ้นหรือหลุดลงก็ได้',
  ],
};

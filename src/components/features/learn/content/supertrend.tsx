import {
  CalendarDaysIcon,
  ListChecksIcon,
  MoveVerticalIcon,
  SlidersHorizontalIcon,
} from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { LineMark, PriceFigure, supertrend as supertrendLines, TREND_BARS } from './figures';

const { up, down } = supertrendLines(TREND_BARS);

// shortcut: Joey checks these words in the PR; the Hi-fi only has lesson 0.
export const supertrend: LessonContent = {
  intro:
    'เส้นเดียวที่วางอยู่ใต้ราคาตอนขาขึ้น และย้ายไปอยู่เหนือราคาตอนขาลง เปลี่ยนสีทุกครั้งที่แนวโน้มกลับตัว ดูง่ายว่าตอนนี้อยู่ฝั่งไหน',
  minutes: 2,
  look: {
    figure: (
      <PriceFigure
        bars={TREND_BARS}
        lines={[
          { points: up, color: 'success-700', width: 2.5 },
          { points: down, color: 'error-700', width: 2.5 },
        ]}
        label="ตัวอย่าง: เส้นเขียวไต่ขึ้นใต้ราคาตอนขาขึ้น พอราคาปิดหลุดเส้น เส้นย้ายไปอยู่เหนือราคาและเปลี่ยนเป็นสีแดง"
      />
    ),
    legend: [
      {
        mark: <LineMark color="success-700" />,
        term: 'เส้นเขียวใต้ราคา',
        text: 'ขาขึ้น เส้นเลื่อนขึ้นตามราคา ไม่ถอยลง',
      },
      {
        mark: <LineMark color="error-700" />,
        term: 'เส้นแดงเหนือราคา',
        text: 'ขาลง เส้นเลื่อนลงตามราคา ไม่ถอยขึ้น',
      },
      {
        mark: <MoveVerticalIcon aria-hidden className="size-5.5 text-primary-700" />,
        term: 'ระยะห่างจากราคา',
        text: 'ห่างตามความแกว่งของหุ้น (3 เท่าของ ATR 10 วัน) หุ้นแกว่งแรง เส้นก็อยู่ห่าง',
      },
    ],
  },
  read: [
    { tone: 'up', tag: 'เส้นเขียว', text: 'แนวโน้มขาขึ้น ตราบใดที่ราคาปิดยังไม่หลุดเส้น' },
    { tone: 'dn', tag: 'เส้นแดง', text: 'แนวโน้มขาลง จนกว่าราคาปิดจะทะลุเส้นขึ้นไป' },
    { tone: 'hold', tag: 'ราคาชิดเส้น', text: 'แนวโน้มเดิมกำลังถูกทดสอบ ถ้าปิดทะลุ เส้นจะย้ายฝั่งและเปลี่ยนสี' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: SlidersHorizontalIcon,
        text: 'กดปุ่ม Indicator แล้วเลือก Supertrend คำอธิบายเหนือกราฟบอก ▲ ขาขึ้น หรือ ▼ ขาลง ไม่ต้องดูสีอย่างเดียว',
      },
      { icon: CalendarDaysIcon, text: 'คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
      { icon: ListChecksIcon, text: 'การ์ดสัญญาณรวมนับ Supertrend ด้วย ว่าตอนนี้ขาขึ้นหรือขาลง' },
    ],
  },
  caution: [
    'ตลาดออกข้าง ราคาวิ่งข้ามเส้นไปมา เส้นจะเปลี่ยนสีบ่อยและหลอกได้',
    'เส้นเปลี่ยนสีตามราคาปิด ระหว่างวันราคาอาจหลุดเส้นแล้วกลับมาได้ แท่งของวันนี้ยังไม่จบจนตลาดปิด',
  ],
};

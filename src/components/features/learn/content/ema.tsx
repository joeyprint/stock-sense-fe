import { CalendarDaysIcon, ListChecksIcon, SlidersHorizontalIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { closes, ema as average, LineMark, PriceFigure, TREND_BARS } from './figures';

const prices = closes(TREND_BARS);

// shortcut: Joey checks these words in the PR; the Hi-fi only has lesson 0.
export const ema: LessonContent = {
  intro:
    'เส้นค่าเฉลี่ยเอาราคาปิดย้อนหลังหลายวันมาเฉลี่ยเป็นเส้นเดียว ตัดความแกว่งรายวันออก ให้เห็นว่าราคากำลังไปทางไหน SMA ให้ทุกวันมีน้ำหนักเท่ากัน ส่วน EMA ให้วันล่าสุดมีน้ำหนักมากกว่า เลยหันตามราคาได้เร็วกว่า',
  minutes: 2,
  look: {
    figure: (
      <PriceFigure
        bars={TREND_BARS}
        lines={[
          { points: average(prices, 50), color: 'primary-700' },
          { points: average(prices, 20), color: 'secondary-600' },
        ]}
        label="ตัวอย่าง: ราคาขึ้นแล้วกลับลง EMA 20 ตามราคาใกล้กว่า และตัดลงใต้ EMA 50 หลังราคาเริ่มลง"
      />
    ),
    legend: [
      {
        mark: <LineMark color="secondary-600" />,
        term: 'EMA 20 เส้นเร็ว',
        text: 'เฉลี่ย 20 วัน ตามราคาใกล้ เห็นทิศระยะสั้น',
      },
      {
        mark: <LineMark color="primary-700" />,
        term: 'EMA 50 เส้นกลาง',
        text: 'เฉลี่ย 50 วัน ช้ากว่า เห็นทิศระยะกลาง',
      },
      {
        mark: <LineMark color="info-800" dash />,
        term: 'EMA 200 เส้นช้า',
        text: 'เฉลี่ย 200 วัน เส้นประ ดูแนวโน้มใหญ่ เห็นชัดในช่วง 1Y',
      },
    ],
  },
  read: [
    { tone: 'up', tag: 'ราคาเหนือเส้น', text: 'ราคายืนเหนือ EMA 50 แนวโน้มขาขึ้น' },
    { tone: 'dn', tag: 'ราคาใต้เส้น', text: 'ราคาอยู่ใต้ EMA 50 แนวโน้มขาลง' },
    { tone: 'up', tag: 'ตัดขึ้น', text: 'EMA 20 ตัดขึ้นเหนือ EMA 50 แรงซื้อระยะสั้นเริ่มนำ' },
    { tone: 'dn', tag: 'ตัดลง', text: 'EMA 20 ตัดลงใต้ EMA 50 แรงขายระยะสั้นเริ่มนำ' },
    { tone: 'hold', tag: 'เส้นพันกัน', text: 'เส้นแบนและพันกันไปมา ตลาดยังไม่เลือกทาง' },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: SlidersHorizontalIcon,
        text: 'กดปุ่ม Indicator บนการ์ดกราฟ แล้วเลือก EMA 20, EMA 50 หรือ EMA 200 เปิดพร้อมกันได้ทั้ง 3 เส้น นับเป็น 1 ตัว',
      },
      {
        icon: CalendarDaysIcon,
        text: 'EMA คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD ไม่ขึ้นใน 1H และ 1D',
      },
      {
        icon: ListChecksIcon,
        text: 'การ์ดสัญญาณรวมใช้ EMA ด้วย เช่น "ราคายืนเหนือ EMA 50 และ EMA 50 อยู่เหนือ EMA 200"',
      },
    ],
  },
  caution: [
    'เส้นค่าเฉลี่ยมาช้ากว่าราคาเสมอ สัญญาณตัดกันมักมาหลังราคาเลี้ยวไปแล้วสักพัก',
    'ช่วงตลาดออกข้าง เส้นจะตัดกันไปมาบ่อยและหลอกได้ ดู ADX ประกอบว่าแนวโน้มแรงพอไหม',
  ],
};

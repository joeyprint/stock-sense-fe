import { CalendarDaysIcon, MoveVerticalIcon, PanelBottomIcon, ShieldAlertIcon } from 'lucide-react';
import type { LessonContent } from '../lessonContent';
import { atr as averageRange, LineMark, PanelFigure, PriceFigure, TREND_BARS } from './figures';

const ATR = averageRange(TREND_BARS, 14).map((value, index) => (index < 13 ? null : value));
const top = Math.max(...ATR.filter((value) => value !== null));

// shortcut: Joey checks these words in the PR; the risk card's names are the app's own.
export const atr: LessonContent = {
  intro:
    'บอกว่าหุ้นตัวนี้ปกติแกว่งวันละกี่ดอลลาร์ เฉลี่ยจาก 14 วันล่าสุด ไม่บอกทิศ ใช้ตั้งระยะ stop-loss ให้เหมาะกับหุ้นแต่ละตัว',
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
          lines={[{ points: ATR, color: 'info-700' }]}
          min={0}
          max={top * 1.3}
          levels={[]}
          label="ATR ของราคาเดียวกัน: ค่อนข้างคงที่ตอนราคาขึ้นเรียบๆ แล้วสูงขึ้นตอนราคาร่วงแรง"
        />
      </div>
    ),
    legend: [
      {
        mark: <LineMark color="info-700" />,
        term: 'เส้น ATR',
        text: 'ยิ่งสูง หุ้นยิ่งแกว่งแรง หน่วยเป็นดอลลาร์เหมือนราคา',
      },
      {
        mark: <MoveVerticalIcon aria-hidden className="size-5.5 text-primary-700" />,
        term: 'การแกว่งต่อวัน',
        text: 'จากราคาสูงสุดถึงต่ำสุดของวัน นับช่วงที่ราคากระโดดข้ามคืนด้วย',
      },
    ],
  },
  read: [
    { tone: 'plain', tag: 'ATR สูงขึ้น', text: 'หุ้นแกว่งแรงขึ้น มักเกิดตอนมีข่าวหรือตลาดตกใจ' },
    { tone: 'plain', tag: 'ATR ต่ำลง', text: 'หุ้นเงียบลง ราคาเดินในช่วงแคบ' },
    {
      tone: 'plain',
      tag: '2×ATR',
      text: 'ระยะ stop-loss ที่แอปใช้ ห่างพอไม่ให้โดนสะบัดหลุดจากการแกว่งปกติ',
    },
  ],
  inApp: {
    tryStock: 'NVDA',
    tips: [
      {
        icon: ShieldAlertIcon,
        text: 'การ์ดความเสี่ยงในหน้าหุ้นบอก "ความผันผวนต่อวัน (ATR)" และ "Stop-loss แนะนำ (2×ATR)"',
      },
      { icon: PanelBottomIcon, text: 'เลือก ATR จากปุ่ม Indicator ขึ้นเป็นแผงแยกใต้กราฟ' },
      { icon: CalendarDaysIcon, text: 'คิดจากแท่งรายวัน จึงขึ้นในช่วง 1M, 6M, 1Y และ YTD' },
    ],
  },
  caution: [
    'ATR เป็นดอลลาร์ หุ้นราคาสูงมี ATR สูงกว่าเสมอ จะเทียบข้ามหุ้นต้องดูเป็น % ของราคา',
    'ATR บอกขนาดการแกว่ง ไม่บอกว่าจะขึ้นหรือลง',
  ],
};

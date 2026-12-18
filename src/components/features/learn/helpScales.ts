import type { IndicatorId } from '@/lib/indicatorCatalog';
import type { ReadTone } from './lessonContent';

export type HelpScale = {
  /** The API line the value comes from. */
  line: string;
  /** Level lines between 0 and 100, e.g. 30 and 70. */
  marks: number[];
  /** One colour per stretch between the marks, low to high. */
  zones: ReadTone[];
  /** What the value means, after "NVDA ตอนนี้ 58 =". */
  describe: (value: number) => string;
};

/** Indicators read against fixed levels: the help panel draws their 0–100 scale with today's value (Hi-fi J6 · 2). */
export const HELP_SCALES: Partial<Record<IndicatorId, HelpScale>> = {
  rsi14: {
    line: 'rsi',
    marks: [30, 70],
    zones: ['up', 'plain', 'dn'],
    describe: (value) =>
      value > 70 ? 'ซื้อกันร้อนเกินไป' : value < 30 ? 'ขายกันมากเกินไป' : 'กลางๆ ยังไม่ร้อน',
  },
  adx14: {
    line: 'adx',
    marks: [25],
    zones: ['hold', 'plain'],
    describe: (value) => (value >= 25 ? 'แนวโน้มชัด' : 'แนวโน้มอ่อน หรือตลาดออกข้าง'),
  },
};

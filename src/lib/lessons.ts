import { INDICATOR_GROUPS, indicatorInfo, type IndicatorId } from './indicatorCatalog';

export type Lesson = {
  /** The page: /learn/{slug}. */
  slug: string;
  title: string;
  /** One line under the title in the list (Hi-fi Learn). */
  tagline: string;
  /** What it teaches; the group comes from the catalog, so a lesson sits where its indicator does. */
  indicators: readonly IndicatorId[];
};

/** Lesson 0, before any indicator: on its own card at the top. */
export const FIRST_LESSON = {
  slug: 'candlestick',
  title: 'กราฟแท่งเทียนอ่านยังไง',
  tagline: 'เริ่มที่นี่ · บทที่ 0',
};

/** One lesson per idea: the three EMAs are one. Taglines from the Hi-fi; Volume and VWAP are not on it. */
export const LESSONS: readonly Lesson[] = [
  {
    slug: 'ema',
    title: 'EMA / SMA',
    tagline: 'เส้นค่าเฉลี่ย ดูทิศทางหลัก',
    indicators: ['ema20', 'ema50', 'ema200'],
  },
  {
    slug: 'supertrend',
    title: 'Supertrend',
    tagline: 'เส้นเปลี่ยนสีเมื่อแนวโน้มกลับตัว',
    indicators: ['supertrend'],
  },
  { slug: 'adx', title: 'ADX', tagline: 'บอกความแรง ไม่บอกทิศ', indicators: ['adx14'] },
  { slug: 'rsi', title: 'RSI', tagline: 'แห่ซื้อหรือแห่ขายมากไปหรือยัง', indicators: ['rsi14'] },
  { slug: 'macd', title: 'MACD', tagline: 'โมเมนตัมกำลังเร่งหรือแผ่ว', indicators: ['macd'] },
  { slug: 'bollinger', title: 'Bollinger Bands', tagline: 'กรอบราคาปกติ', indicators: ['bb20'] },
  { slug: 'atr', title: 'ATR', tagline: 'ใช้ตั้ง stop-loss', indicators: ['atr14'] },
  {
    slug: 'volume',
    title: 'Volume เฉลี่ย',
    tagline: 'วันนี้ซื้อขายกันมากกว่าปกติไหม',
    indicators: ['volumeAvg20'],
  },
  { slug: 'vwap', title: 'VWAP', tagline: 'ราคาเฉลี่ยของวัน ถ่วงด้วยปริมาณ', indicators: ['vwap'] },
];

/** The catalog's groups in order, each with its lessons; a group with none is left out. */
export function lessonsByGroup() {
  return INDICATOR_GROUPS.map((group) => ({
    ...group,
    lessons: LESSONS.filter(({ indicators }) => indicatorInfo(indicators[0]).group === group.id),
  })).filter(({ lessons }) => lessons.length > 0);
}

/** Lesson 0 or an indicator lesson by its slug; undefined for anything else. */
export function findLesson(slug: string) {
  return slug === FIRST_LESSON.slug ? FIRST_LESSON : LESSONS.find((lesson) => lesson.slug === slug);
}

/** Every lesson in reading order, lesson 0 first: a lesson's number is its place here. */
export const LESSON_ORDER = [FIRST_LESSON, ...LESSONS];

/** The small label over a lesson's title, e.g. "ร้อนเกินไปไหม · บทที่ 4". */
export function lessonBadge(slug: string) {
  const number = LESSON_ORDER.findIndex((lesson) => lesson.slug === slug);
  const lesson = LESSONS.find((item) => item.slug === slug);
  if (!lesson) return `เริ่มที่นี่ · บทที่ ${number}`;
  const group = INDICATOR_GROUPS.find(({ id }) => id === indicatorInfo(lesson.indicators[0]).group);
  return `${group?.label} · บทที่ ${number}`;
}

import { INDICATORS } from './indicatorCatalog';
import { findLesson, lessonBadge, LESSONS, lessonsByGroup } from './lessons';

it('teaches every indicator of the catalog in exactly one lesson', () => {
  const taught = LESSONS.flatMap(({ indicators }) => indicators);
  expect([...taught].sort()).toEqual(INDICATORS.map(({ id }) => id).sort());
});

it('puts the lessons under the catalog groups, in order, like the Hi-fi', () => {
  expect(
    lessonsByGroup().map(({ label, lessons }) => [label, lessons.map(({ slug }) => slug)]),
  ).toEqual([
    ['แนวโน้มไปทางไหน', ['ema', 'supertrend']],
    ['แนวโน้มแรงไหม', ['adx']],
    ['ร้อนเกินไปไหม', ['rsi', 'macd']],
    ['แกว่งแค่ไหน', ['bollinger', 'atr']],
    ['มีคนเล่นจริงไหม', ['volume', 'vwap']],
  ]);
});

it('finds lesson 0 and indicator lessons by slug, and nothing else', () => {
  expect(findLesson('candlestick')?.title).toBe('กราฟแท่งเทียนอ่านยังไง');
  expect(findLesson('rsi')?.title).toBe('RSI');
  expect(findLesson('nope')).toBeUndefined();
});

it('labels lesson 0 as the start and others with their group and number', () => {
  expect(lessonBadge('candlestick')).toBe('เริ่มที่นี่ · บทที่ 0');
  expect(lessonBadge('rsi')).toBe('ร้อนเกินไปไหม · บทที่ 4');
});

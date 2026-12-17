import type { components } from './api/schema';

export type Signal = NonNullable<components['schemas']['Signal']>;
export type SignalRating = components['schemas']['SignalRating'];
export type SignalLabel = components['schemas']['SignalLabel'];
export type SignalReason = SignalRating['reasons'][number];
/** A rating's time frame: the monthly one is worked out on weekly bars. */
export type SignalFrame = 'daily' | 'monthly';

/** The API's labels in Thai, with the Signal chip's kind (icon and colour). */
export const SIGNAL_LABELS = {
  ADD: { text: 'เข้าเพิ่ม', kind: 'up' },
  HOLD: { text: 'ถือ', kind: 'hold' },
  CAUTION: { text: 'ระวัง', kind: 'dn' },
} as const satisfies Record<SignalLabel, { text: string; kind: 'up' | 'hold' | 'dn' }>;

type Words = { bar: string; weekly: string };
const WORDS: Record<SignalFrame, Words> = {
  daily: { bar: 'วัน', weekly: '' },
  monthly: { bar: 'สัปดาห์', weekly: ' รายสัปดาห์' },
};

const whole = (value: number | null) => Math.round(value ?? 0);
const crossed =
  (way: string) =>
  (value: number | null, { bar }: Words) =>
    whole(value) === 0
      ? `MACD ตัดเส้น signal ${way}${bar}นี้`
      : `MACD ตัดเส้น signal ${way}เมื่อ ${whole(value)} ${bar}ก่อน`;

/** Each reason code in Thai. `value` is bars since the cross, the RSI or the ADX, as the API documents. */
const REASONS: Record<SignalReason['code'], (value: number | null, words: Words) => string> = {
  PRICE_ABOVE_EMA50: () => 'ราคายืนเหนือ EMA 50',
  PRICE_BELOW_EMA50: () => 'ราคาอยู่ใต้ EMA 50',
  EMA50_ABOVE_EMA200: () => 'EMA 50 อยู่เหนือ EMA 200',
  EMA50_BELOW_EMA200: () => 'EMA 50 อยู่ใต้ EMA 200',
  PRICE_ABOVE_EMA20: () => 'ราคายืนเหนือ EMA 20',
  PRICE_BELOW_EMA20: () => 'ราคาอยู่ใต้ EMA 20',
  EMA20_ABOVE_EMA50: () => 'EMA 20 อยู่เหนือ EMA 50',
  EMA20_BELOW_EMA50: () => 'EMA 20 อยู่ใต้ EMA 50',
  SUPERTREND_UP: () => 'Supertrend เป็นขาขึ้น',
  SUPERTREND_DOWN: () => 'Supertrend เป็นขาลง',
  MACD_CROSS_UP: crossed('ขึ้น'),
  MACD_CROSS_DOWN: crossed('ลง'),
  MACD_ABOVE_SIGNAL: () => 'MACD อยู่เหนือเส้น signal',
  MACD_BELOW_SIGNAL: () => 'MACD อยู่ใต้เส้น signal',
  RSI_HOT: (value, { weekly }) => `RSI${weekly} ${whole(value)} เกิน 70 ร้อนแรง ระวังย่อตัว`,
  RSI_STRONG: (value, { weekly }) => `RSI${weekly} ${whole(value)} แรงซื้อดี`,
  RSI_WEAK: (value, { weekly }) => `RSI${weekly} ${whole(value)} แรงซื้ออ่อน`,
  RSI_OVERSOLD: (value, { weekly }) => `RSI${weekly} ${whole(value)} ต่ำกว่า 30 ขายมากเกินไป`,
  TREND_STRONG: (value, { weekly }) => `ADX${weekly} ${whole(value)} เทรนด์ชัด`,
  TREND_WEAK: (value, { weekly }) => `ADX${weekly} ${whole(value)} ยังไม่มีเทรนด์ชัด`,
};

/**
 * The reasons of a rating in Thai, in the API's order. A code this app does not know yet
 * (the backend added one) is left out rather than shown raw.
 */
export function reasonTexts(rating: SignalRating, frame: SignalFrame) {
  return rating.reasons.flatMap(({ code, value, points }) => {
    const text = Object.hasOwn(REASONS, code) && REASONS[code](value, WORDS[frame]);
    return text ? [{ code, text, points }] : [];
  });
}

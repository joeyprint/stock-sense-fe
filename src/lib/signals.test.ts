import { reasonTexts, SIGNAL_LABELS, type SignalRating } from './signals';

const rating = (reasons: unknown[]) =>
  ({ score: 0, label: 'HOLD', reasons }) as unknown as SignalRating;

it('says each label in Thai with the chip kind', () => {
  expect(SIGNAL_LABELS.ADD).toEqual({ text: 'เข้าเพิ่ม', kind: 'up' });
  expect(SIGNAL_LABELS.CAUTION).toEqual({ text: 'ระวัง', kind: 'dn' });
});

it('puts the reasons in Thai with their values, in order, in days or weeks', () => {
  const reasons = rating([
    { code: 'PRICE_ABOVE_EMA50', value: null, points: 10 },
    { code: 'MACD_CROSS_UP', value: 2, points: 10 },
    { code: 'RSI_STRONG', value: 63.4, points: 10 },
    { code: 'TREND_WEAK', value: 18.6, points: 0 },
  ]);
  expect(reasonTexts(reasons, 'daily').map(({ text }) => text)).toEqual([
    'ราคายืนเหนือ EMA 50',
    'MACD ตัดเส้น signal ขึ้นเมื่อ 2 วันก่อน',
    'RSI 63 แรงซื้อดี',
    'ADX 19 ยังไม่มีเทรนด์ชัด',
  ]);
  expect(reasonTexts(reasons, 'monthly').map(({ text }) => text)).toEqual([
    'ราคายืนเหนือ EMA 50',
    'MACD ตัดเส้น signal ขึ้นเมื่อ 2 สัปดาห์ก่อน',
    'RSI รายสัปดาห์ 63 แรงซื้อดี',
    'ADX รายสัปดาห์ 19 ยังไม่มีเทรนด์ชัด',
  ]);
  expect(
    reasonTexts(rating([{ code: 'MACD_CROSS_DOWN', value: 0, points: -10 }]), 'daily'),
  ).toEqual([{ code: 'MACD_CROSS_DOWN', text: 'MACD ตัดเส้น signal ลงวันนี้', points: -10 }]);
});

it('leaves out a reason code it does not know', () => {
  const reasons = rating([
    { code: 'VOLUME_SPIKE', value: 3, points: 5 },
    { code: 'toString', value: null, points: 0 },
    { code: 'SUPERTREND_DOWN', value: null, points: -25 },
  ]);
  expect(reasonTexts(reasons, 'daily').map(({ text }) => text)).toEqual(['Supertrend เป็นขาลง']);
});

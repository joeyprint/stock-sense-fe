import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Signal } from '@/lib/signals';
import { SignalCard } from './SignalCard';

const signal: Signal = {
  asOfDate: '2026-12-11',
  daily: {
    score: 62,
    label: 'ADD',
    reasons: [
      { code: 'PRICE_ABOVE_EMA50', value: null, points: 10 },
      { code: 'MACD_CROSS_DOWN', value: 2, points: -10 },
      { code: 'TREND_WEAK', value: 18, points: 0 },
    ],
  },
  monthly: {
    score: -18,
    label: 'HOLD',
    reasons: [{ code: 'RSI_STRONG', value: 63, points: 10 }],
  },
  risk: { stopLoss: 134.6, atr: 3.85 },
};

it('shows both ratings and the daily reasons, each side said in words, then the monthly ones', async () => {
  render(<SignalCard signal={signal} />);
  const daily = screen.getByRole('button', { name: 'รายวัน เข้าเพิ่ม คะแนน +62' });
  expect(daily).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'รายเดือน ถือ คะแนน −18' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  const reasons = () => screen.getAllByRole('listitem').map(({ textContent }) => textContent);
  expect(reasons()).toEqual([
    'หนุน: ราคายืนเหนือ EMA 50',
    'ถ่วง: MACD ตัดเส้น signal ลงเมื่อ 2 วันก่อน',
    'ไม่นับคะแนน: ADX 18 ยังไม่มีเทรนด์ชัด',
  ]);
  expect(screen.getByText(/ไม่ใช่คำแนะนำการลงทุน/)).toHaveTextContent('11 ธ.ค. 2026');

  await userEvent.click(screen.getByRole('button', { name: /^รายเดือน/ }));
  expect(screen.getByRole('heading', { name: 'เหตุผลรายเดือน' })).toBeInTheDocument();
  expect(reasons()).toEqual(['หนุน: RSI รายสัปดาห์ 63 แรงซื้อดี']);
});

it('keeps the monthly tile off when there is no monthly rating yet', () => {
  render(<SignalCard signal={{ ...signal, monthly: null }} />);
  const monthly = screen.getByRole('button', { name: /^รายเดือน/ });
  expect(monthly).toBeDisabled();
  expect(within(monthly).getByText('ประวัติยังสั้นเกินไป')).toBeInTheDocument();
});

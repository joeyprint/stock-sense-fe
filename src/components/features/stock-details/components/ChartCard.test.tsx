import { act, render, screen } from '@testing-library/react';
import type { ChartBar, PriceChartProps } from '@/components/ui/PriceChart';
import type { Candles } from '@/lib/api/stocks';
import { makeCandles } from '@/test/stocks';
import { ChartCard } from './ChartCard';

let pointAt: (bar: ChartBar | null) => void;
jest.mock('@/components/ui/PriceChart', () => ({
  PriceChart: ({ onPointBar }: PriceChartProps) => {
    pointAt = onPointBar!;
    return null;
  },
}));

const card = (candles: Candles) => (
  <ChartCard
    range={candles.range}
    candles={candles}
    loading={false}
    summary=""
    onRetry={jest.fn()}
  />
);
// Daily bars of 10 and 11 December; 5-minute bars from 07:00 Thai time.
const month = makeCandles('1M');
const day = makeCandles('1D');

it('shows the latest bar, the one pointed at, then the latest again', () => {
  render(card(month));
  expect(screen.getByText('11 ธ.ค. 2026')).toBeInTheDocument();
  expect(screen.getByText('ปิด').nextSibling).toHaveTextContent('$110.00');

  act(() => pointAt(month.bars[0]));
  expect(screen.getByText('10 ธ.ค. 2026')).toBeInTheDocument();
  expect(screen.getByText('เปิด').nextSibling).toHaveTextContent('$100.00');
  expect(screen.getByText('สูง').nextSibling).toHaveTextContent('$106.00');
  expect(screen.getByText('ต่ำ').nextSibling).toHaveTextContent('$99.00');
  expect(screen.getByText('ปิด').nextSibling).toHaveTextContent('$105.00');
  expect(screen.getByText('Volume').nextSibling).toHaveTextContent('5K');

  act(() => pointAt(null));
  expect(screen.getByText('11 ธ.ค. 2026')).toBeInTheDocument();
});

it('forgets the pointed bar when the range changes, and shows Thai time for short bars', () => {
  const { rerender } = render(card(month));
  act(() => pointAt(month.bars[0]));
  rerender(card(day));
  expect(screen.getByText('10 ธ.ค. 07:05 น.')).toBeInTheDocument();
  expect(screen.getByText('ปิด').nextSibling).toHaveTextContent('$110.00');
});

import { render, screen } from '@testing-library/react';
import { InsightCard } from './InsightCard';

const props = {
  ticker: 'NVDA',
  signal: 'ADD',
  summary: 'MACD เพิ่งตัดขึ้น',
  href: '/stocks/NVDA',
} as const;

it('is one link to the stock that says it is from AI, with the signal in words', () => {
  render(<InsightCard {...props} />);
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', '/stocks/NVDA');
  expect(link).toHaveTextContent('สรุปโดย AI:NVDAเข้าเพิ่มMACD เพิ่งตัดขึ้น');
  expect(screen.getByText('สรุปโดย AI:')).toHaveClass('sr-only');
  expect(link).not.toHaveTextContent('ดูเหตุผล');
});

it('adds a footer with the price, the change and "ดูเหตุผล" when the change is given', () => {
  render(<InsightCard {...props} signal="CAUTION" price={251.1} change={-2.14} />);
  const link = screen.getByRole('link');
  expect(link).toHaveTextContent('ระวัง');
  expect(link).toHaveTextContent('$251.10');
  expect(link).toHaveTextContent('ดูเหตุผล');
});

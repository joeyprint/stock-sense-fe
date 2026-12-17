import { render, screen } from '@testing-library/react';
import { InsightCard } from './InsightCard';

const props = {
  ticker: 'NVDA',
  signal: 'ADD',
  summary: 'MACD เพิ่งตัดขึ้น',
  href: '/stocks/NVDA',
} as const;

it('is one link to the stock, with the signal in words and the AI label', () => {
  render(<InsightCard {...props} />);
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', '/stocks/NVDA');
  expect(link).toHaveTextContent('NVDAเข้าเพิ่มMACD เพิ่งตัดขึ้นสรุปโดย AI');
});

it('shows the change and "ดูเหตุผล" in place of the label when given', () => {
  render(<InsightCard {...props} signal="CAUTION" change={-2.14} />);
  const link = screen.getByRole('link');
  expect(link).toHaveTextContent('ระวัง');
  expect(link).toHaveTextContent('ดูเหตุผล');
  expect(screen.getByText('สรุปโดย AI')).toHaveClass('sr-only');
});

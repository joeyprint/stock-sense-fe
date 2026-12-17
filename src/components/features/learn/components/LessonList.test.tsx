import { render, screen, within } from '@testing-library/react';
import { LessonList } from './LessonList';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));

it('links lesson 0 first, then every lesson under its group', () => {
  render(<LessonList />);
  expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', '/learn/candlestick');
  const trend = screen.getByRole('region', { name: 'แนวโน้มไปทางไหน' });
  expect(
    within(trend)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href')),
  ).toEqual(['/learn/ema', '/learn/supertrend']);
  expect(screen.getByRole('link', { name: 'RSI แห่ซื้อหรือแห่ขายมากไปหรือยัง' })).toHaveAttribute(
    'href',
    '/learn/rsi',
  );
  expect(screen.getAllByRole('region')).toHaveLength(5);
});

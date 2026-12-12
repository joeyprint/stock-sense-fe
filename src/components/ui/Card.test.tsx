import { render, screen } from '@testing-library/react';
import { Card } from './Card';

it('is a plain box by default, not something to click', () => {
  render(<Card>มูลค่าทั้งหมด</Card>);
  const card = screen.getByText('มูลค่าทั้งหมด');
  expect(card.tagName).toBe('DIV');
  expect(card).not.toHaveClass('hover:shadow-card-hover');
});

it('turns its one link into the card with asChild', () => {
  render(
    <Card interactive asChild>
      <a href="/stocks/AAPL">AAPL</a>
    </Card>,
  );
  expect(screen.getByRole('link', { name: 'AAPL' })).toHaveClass(
    'bg-card',
    'hover:shadow-card-hover',
  );
});

it('lets className replace the padding, e.g. for a list of rows', () => {
  render(<Card className="p-0">แถวหุ้น</Card>);
  expect(screen.getByText('แถวหุ้น')).toHaveClass('p-0');
  expect(screen.getByText('แถวหุ้น')).not.toHaveClass('p-4');
});

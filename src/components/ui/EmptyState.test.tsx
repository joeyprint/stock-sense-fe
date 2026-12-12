import { render, screen } from '@testing-library/react';
import { Button } from './Button';
import { EmptyState } from './EmptyState';

it('shows the title as a heading with its description and one action', () => {
  render(
    <EmptyState
      illustration="watchlist"
      title="ยังไม่มีหุ้นใน Watchlist"
      description="เพิ่มหุ้นที่สนใจ"
      action={<Button>เพิ่มหุ้น</Button>}
    />,
  );
  expect(
    screen.getByRole('heading', { level: 2, name: 'ยังไม่มีหุ้นใน Watchlist' }),
  ).toBeInTheDocument();
  expect(screen.getByText('เพิ่มหุ้นที่สนใจ')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'เพิ่มหุ้น' })).toBeInTheDocument();
});

it('hides the picture from screen readers and follows the page heading level', () => {
  const { container } = render(
    <EmptyState illustration="search" title='ไม่พบ "NVX"' headingLevel={3} />,
  );
  expect(container.querySelector('svg')?.closest('[aria-hidden]')).not.toBeNull();
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('ไม่พบ "NVX"');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

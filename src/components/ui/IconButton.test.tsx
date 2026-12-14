import { render, screen } from '@testing-library/react';
import { Fab } from './Fab';
import { IconButton } from './IconButton';

it('labels the button and shows the toggle-on fill when pressed', () => {
  render(<IconButton icon="★" label="นำ NVDA ออกจาก Watchlist" pressed />);
  const button = screen.getByRole('button', { name: 'นำ NVDA ออกจาก Watchlist' });
  expect(button).toHaveAttribute('aria-pressed', 'true');
  expect(button).toHaveClass('bg-secondary-50', 'text-secondary-500', 'size-12');
});

it('is not a toggle unless pressed is given', () => {
  render(<IconButton icon="!" label="แจ้งเตือน" />);
  expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed');
});

it('compact FAB keeps its label for screen readers', () => {
  render(
    <Fab icon={<svg aria-hidden />} extended={false}>
      ถาม AI
    </Fab>,
  );
  expect(screen.getByRole('button', { name: 'ถาม AI' })).toHaveClass('w-14');
  expect(screen.getByText('ถาม AI')).toHaveClass('sr-only');
});

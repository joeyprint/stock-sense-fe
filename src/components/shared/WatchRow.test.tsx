import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WatchRow } from './WatchRow';

it('makes the whole active row one link that reads price, change and signal', () => {
  render(
    <WatchRow
      ticker="AAPL"
      name="Apple"
      price={231.8}
      change={0.42}
      spark={[1, 2, 3]}
      signal="hold"
      href="/stocks/AAPL"
    />,
  );
  const link = screen.getByRole('link', { name: 'Apple 231.80 ดอลลาร์ ขึ้น 0.42% สัญญาณ ถือ' });
  expect(link).toHaveAttribute('href', '/stocks/AAPL');
  expect(screen.getByText('$231.80')).toBeInTheDocument();
});

it('shows "—" when the backend has no quote', () => {
  render(<WatchRow ticker="NVDA" name="NVIDIA" price={null} change={null} href="/stocks/NVDA" />);
  expect(screen.getByText('—')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'NVIDIA ไม่มีราคา' })).toBeInTheDocument();
});

it('inactive row is gray, opens details instead of linking, and has its own remove button', async () => {
  const onOpen = jest.fn();
  const onRemove = jest.fn();
  render(
    <WatchRow
      ticker="WBA"
      name="Walgreens"
      price={11.45}
      change={0}
      status="inactive"
      href="/stocks/WBA"
      onOpen={onOpen}
      onRemove={onRemove}
    />,
  );
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  expect(screen.getByText('หยุดซื้อขาย')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Walgreens หยุดซื้อขาย' }));
  expect(onOpen).toHaveBeenCalledTimes(1);
  await userEvent.click(screen.getByRole('button', { name: 'ลบ WBA ออกจาก Watchlist' }));
  expect(onRemove).toHaveBeenCalledTimes(1);
});

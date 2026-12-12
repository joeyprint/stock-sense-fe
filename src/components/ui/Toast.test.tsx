import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast, Toaster } from './Toast';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => jest.runOnlyPendingTimers());
  jest.useRealTimers();
});

const user = () => userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

it('shows the message politely without moving focus', () => {
  render(<Toaster />);
  act(() => toast('บันทึกการซื้อ VOO แล้ว'));
  expect(screen.getByText('บันทึกการซื้อ VOO แล้ว')).toBeInTheDocument();
  expect(document.body).toHaveFocus();
});

it('runs the action and closes', async () => {
  const undo = jest.fn();
  render(<Toaster />);
  act(() => toast('ลบ WBA ออกแล้ว', { action: { label: 'เลิกทำ', onClick: undo } }));
  await user().click(screen.getByRole('button', { name: 'เลิกทำ' }));
  expect(undo).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('ลบ WBA ออกแล้ว')).not.toBeInTheDocument();
});

it('replaces the old toast with the new one', () => {
  render(<Toaster />);
  act(() => toast('เพิ่ม NVDA เข้า Watchlist'));
  act(() => toast('เพิ่ม AMD เข้า Watchlist'));
  expect(screen.queryByText('เพิ่ม NVDA เข้า Watchlist')).not.toBeInTheDocument();
  expect(screen.getByText('เพิ่ม AMD เข้า Watchlist')).toBeInTheDocument();
});

it('goes away by itself after 4 seconds', () => {
  render(<Toaster />);
  act(() => toast('บันทึกแล้ว'));
  act(() => jest.advanceTimersByTime(3900));
  expect(screen.getByText('บันทึกแล้ว')).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(200));
  expect(screen.queryByText('บันทึกแล้ว')).not.toBeInTheDocument();
});

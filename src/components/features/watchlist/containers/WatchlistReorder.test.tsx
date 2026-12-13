import { act, createEvent, fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast, Toaster } from '@/components/ui/Toast';
import { ApiError } from '@/lib/api/client';
import { getWatchlist, removeFromWatchlist, saveWatchlistOrder } from '@/lib/api/watchlist';
import { renderWithQuery } from '@/test/renderWithQuery';
import { makeWatchlistItem, makeWatchlistPage } from '@/test/stocks';
import { Watchlist } from './Watchlist';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/hooks/useInView', () => ({ useInView: () => ({ ref: null, inView: false }) }));
jest.mock('@/lib/api/watchlist', () => ({
  getWatchlist: jest.fn(),
  removeFromWatchlist: jest.fn(),
  saveWatchlistOrder: jest.fn(),
}));
const get = jest.mocked(getWatchlist);
const remove = jest.mocked(removeFromWatchlist);
const save = jest.mocked(saveWatchlistOrder);

const AAPL = makeWatchlistItem('AAPL');
const NVDA = makeWatchlistItem('NVDA');
const SPY = makeWatchlistItem('SPY');

beforeEach(() => {
  get.mockReset().mockResolvedValue(makeWatchlistPage([AAPL, NVDA, SPY]));
  remove.mockReset().mockResolvedValue(undefined);
  save.mockReset().mockResolvedValue(undefined);
  // jsdom has no layout: rows 64 high, one under the other, so the arrow keys find the next one.
  jest.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
    this: Element,
  ) {
    const row = this.closest('li');
    const index = row ? Array.from(row.parentElement!.children).indexOf(row) : 0;
    return new DOMRect(0, index * 64, 300, 64);
  });
});
afterEach(async () => {
  jest.restoreAllMocks();
  // Toasts outlive a test: they are kept outside React.
  await act(async () => toast('อย่างอื่น'));
});

async function setup() {
  renderWithQuery(
    <>
      <Watchlist />
      <Toaster />
    </>,
  );
  await screen.findByText('AAPL');
  return userEvent.setup();
}
const startOrdering = () => screen.getByRole('button', { name: 'จัดเรียง' });
const handles = () =>
  within(screen.getByRole('list', { name: 'เรียงลำดับหุ้น' }))
    .getAllByRole('button')
    .map((handle) => handle.getAttribute('aria-label'));

async function moveDown(user: ReturnType<typeof userEvent.setup>, symbol: string) {
  act(() => screen.getByRole('button', { name: `ย้าย ${symbol}` }).focus());
  await user.keyboard(' ');
  // The sensor starts listening to the arrow keys a tick later.
  await act(() => new Promise((resolve) => setTimeout(resolve, 50)));
  await user.keyboard('{ArrowDown}');
  await act(() => new Promise((resolve) => setTimeout(resolve, 50)));
  await user.keyboard(' ');
}

it('moves a stock with the keyboard and saves the whole order', async () => {
  const user = await setup();
  await user.click(startOrdering());
  await moveDown(user, 'AAPL');
  await waitFor(() => expect(save.mock.calls[0]?.[0]).toEqual(['NVDA', 'AAPL', 'SPY']));
  expect(handles()).toEqual(['ย้าย NVDA', 'ย้าย AAPL', 'ย้าย SPY']);
});

it('goes back to the saved order and reloads when the list changed elsewhere', async () => {
  save.mockRejectedValue(
    new ApiError(400, 'INVALID_PARAMETER', 'x', undefined, [
      { field: 'symbols', reason: 'MISMATCH' },
    ]),
  );
  const user = await setup();
  await user.click(startOrdering());
  await moveDown(user, 'AAPL');
  expect(await screen.findByText(/Watchlist ถูกแก้จากที่อื่น/)).toBeInTheDocument();
  expect(handles()).toEqual(['ย้าย AAPL', 'ย้าย NVDA', 'ย้าย SPY']);
  expect(get).toHaveBeenCalledTimes(2);
});

it('really removes a stock that could still be undone before ordering starts', async () => {
  const user = await setup();
  await user.click(screen.getByRole('button', { name: 'ลบ NVDA ออกจาก Watchlist' }));
  expect(remove).not.toHaveBeenCalled();
  await user.click(startOrdering());
  expect(remove).toHaveBeenCalledWith('NVDA');
  expect(handles()).toEqual(['ย้าย AAPL', 'ย้าย SPY']);
});

it('loads every page before anything can be moved', async () => {
  let loadSecond = () => {};
  get.mockImplementation((page) =>
    page === 1
      ? Promise.resolve(makeWatchlistPage([AAPL, NVDA], { totalPages: 2 }))
      : new Promise((resolve) => {
          loadSecond = () => resolve(makeWatchlistPage([SPY], { page: 2, totalPages: 2 }));
        }),
  );
  const user = await setup();
  await user.click(startOrdering());
  expect(screen.getByRole('button', { name: 'ย้าย AAPL' })).toBeDisabled();
  await act(async () => loadSecond());
  expect(await screen.findByRole('button', { name: 'ย้าย SPY' })).toBeEnabled();
});

it('starts when a finger is held on a row, not when it scrolls away', async () => {
  await setup();
  jest.useFakeTimers();
  const row = screen.getByText('AAPL');
  const hold = () => {
    // jsdom has no PointerEvent, so it drops these when they are passed as options.
    const press = Object.assign(createEvent.pointerDown(row), {
      pointerType: 'touch',
      isPrimary: true,
    });
    fireEvent(row, press);
  };
  hold();
  fireEvent.pointerCancel(row);
  act(() => jest.advanceTimersByTime(600));
  expect(startOrdering()).toBeInTheDocument();
  hold();
  act(() => jest.advanceTimersByTime(600));
  jest.useRealTimers();
  expect(screen.getByRole('button', { name: 'เสร็จ' })).toBeInTheDocument();
});

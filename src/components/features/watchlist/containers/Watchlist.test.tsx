import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApiError } from '@/lib/api/client';
import { getWatchlist } from '@/lib/api/watchlist';
import { renderWithQuery } from '@/test/renderWithQuery';
import { makeWatchlistItem, makeWatchlistPage } from '@/test/stocks';
import { Watchlist } from './Watchlist';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/watchlist', () => ({ getWatchlist: jest.fn() }));
const get = jest.mocked(getWatchlist);
const down = new ApiError(0, 'NETWORK_ERROR', 'down');

/** Scrolls the end of the list into view, or away from it. */
let scrollToEnd: (isIntersecting: boolean) => void;

beforeEach(() => {
  get.mockReset();
  globalThis.IntersectionObserver = class {
    constructor(callback: IntersectionObserverCallback) {
      scrollToEnd = (isIntersecting) =>
        act(() =>
          callback([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver),
        );
    }
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

it('shows a skeleton, then every stock with its price', async () => {
  get.mockResolvedValue(
    makeWatchlistPage([
      makeWatchlistItem('NVDA', {
        signal: { asOfDate: '2026-12-11', score: -62, label: 'CAUTION' },
      }),
      makeWatchlistItem('AMZN', { quote: null }),
    ]),
  );
  renderWithQuery(<Watchlist />);
  expect(screen.getByText('กำลังโหลด Watchlist')).toBeInTheDocument();
  expect(
    await screen.findByRole('link', {
      name: 'NVDA Corporation 128.29 ดอลลาร์ ขึ้น 0.59% สัญญาณ ระวัง',
    }),
  ).toHaveAttribute('href', '/stocks/NVDA');
  expect(screen.getByRole('link', { name: 'AMZN Corporation ไม่มีราคา' })).toBeInTheDocument();
  expect(screen.queryByText('กำลังโหลด Watchlist')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'เพิ่มหุ้น' })).toHaveAttribute('href', '/search');
});

it.each([
  { name: 'marks delayed prices while stocks trade', delayed: true, labels: 1 },
  { name: 'has no delay label when nothing trades', delayed: false, labels: 0 },
])('$name', async ({ delayed, labels }) => {
  const { source } = makeWatchlistPage([]);
  get.mockResolvedValue(
    makeWatchlistPage([makeWatchlistItem('NVDA')], { source: { ...source, delayed } }),
  );
  renderWithQuery(<Watchlist />);
  await screen.findByText('NVDA');
  expect(screen.queryAllByText('ล่าช้า 15 นาที')).toHaveLength(labels);
});

it('leads a new user to search', async () => {
  get.mockResolvedValue(makeWatchlistPage([], { totalPages: 0 }));
  renderWithQuery(<Watchlist />);
  expect(await screen.findByRole('heading', { name: 'Watchlist ยังว่างอยู่' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'เพิ่มหุ้นตัวแรก' })).toHaveAttribute('href', '/search');
  expect(screen.getByRole('link', { name: 'VOO' })).toHaveAttribute('href', '/stocks/VOO');
});

it('says when it cannot load, and tries again', async () => {
  get.mockRejectedValueOnce(down).mockResolvedValue(makeWatchlistPage([makeWatchlistItem('NVDA')]));
  renderWithQuery(<Watchlist />);
  expect(await screen.findByRole('heading', { name: 'โหลด Watchlist ไม่ได้' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'ลองใหม่' }));
  expect(await screen.findByText('NVDA')).toBeInTheDocument();
});

it('loads the next page only at the end of the list, and stops after the last', async () => {
  get.mockImplementation(async (page) =>
    makeWatchlistPage([makeWatchlistItem(`S${page}`)], { page, totalPages: 3 }),
  );
  renderWithQuery(<Watchlist />);
  await screen.findByText('S1');
  expect(get).toHaveBeenCalledTimes(1);

  // The end stays in view (a tall screen), so it goes on until there is no more.
  scrollToEnd(true);
  expect(await screen.findByText('S3')).toBeInTheDocument();
  expect(screen.queryByText('กำลังโหลดหุ้นเพิ่ม')).not.toBeInTheDocument();
  expect(get).toHaveBeenCalledTimes(3);
});

it('keeps the list when the next page fails, and asks again only when told to', async () => {
  get
    .mockResolvedValueOnce(makeWatchlistPage([makeWatchlistItem('S1')], { totalPages: 2 }))
    .mockRejectedValueOnce(down)
    .mockResolvedValue(makeWatchlistPage([makeWatchlistItem('S2')], { page: 2, totalPages: 2 }));
  renderWithQuery(<Watchlist />);
  await screen.findByText('S1');
  scrollToEnd(true);
  expect(await screen.findByText('โหลดหุ้นที่เหลือไม่ได้')).toBeInTheDocument();
  expect(screen.getByText('S1')).toBeInTheDocument();
  expect(get).toHaveBeenCalledTimes(2);

  await userEvent.click(screen.getByRole('button', { name: 'ลองใหม่' }));
  expect(await screen.findByText('S2')).toBeInTheDocument();
  await waitFor(() => expect(screen.queryByText('โหลดหุ้นที่เหลือไม่ได้')).not.toBeInTheDocument());
});

import { screen, waitFor, within } from '@testing-library/react';
import { ApiError } from '@/lib/api/client';
import { getInsights, type InsightItem } from '@/lib/api/insights';
import { renderWithQuery } from '@/test/renderWithQuery';
import { OverviewInsights } from './OverviewInsights';

jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/insights', () => ({ getInsights: jest.fn() }));
const get = jest.mocked(getInsights);

const item = (symbol: string, createdAt: string): InsightItem => ({
  symbol,
  name: symbol,
  asOfDate: '2026-12-16',
  createdAt,
  stale: false,
  signal: { score: 40, label: 'ADD', previousLabel: null },
  changePercent: -2.14,
  importance: 'HIGH',
  highlights: [],
  summary: `${symbol} MACD เพิ่งตัดขึ้น`,
});
const page = (items: InsightItem[]) => ({
  items,
  page: 1,
  pageSize: 10,
  total: items.length,
  totalPages: 1,
});

beforeEach(() => get.mockReset());

it('shows every insight on phones, the first three with their change from tablets up', async () => {
  const symbols = ['NVDA', 'VOO', 'TSLA', 'AAPL'];
  get.mockResolvedValue(page(symbols.map((symbol, i) => item(symbol, `2026-12-16T22:1${i}:00Z`))));
  renderWithQuery(<OverviewInsights />);
  expect(screen.getByText('กำลังโหลด AI Insights')).toBeInTheDocument();
  // 22:13 UTC is 05:13 the next morning in Thailand.
  expect(await screen.findByText('อัปเดต 17 ธ.ค. 05:13 น.')).toBeInTheDocument();
  const [phone, wide] = screen.getAllByRole('list');
  expect(within(phone).getAllByRole('link')).toHaveLength(4);
  expect(within(phone).queryByText('ดูเหตุผล')).not.toBeInTheDocument();
  const wideLinks = within(wide).getAllByRole('link');
  expect(wideLinks.map((link) => link.getAttribute('href'))).toEqual([
    '/stocks/NVDA',
    '/stocks/VOO',
    '/stocks/TSLA',
  ]);
  expect(wideLinks[0]).toHaveTextContent('−2.14%');
});

it.each([
  { name: 'has none', answer: () => get.mockResolvedValue(page([])) },
  {
    name: 'fails to load',
    answer: () => get.mockRejectedValue(new ApiError(0, 'NETWORK_ERROR', 'down')),
  },
])('shows nothing when it $name', async ({ answer }) => {
  answer();
  const { container } = renderWithQuery(<OverviewInsights />);
  expect(screen.getByText('กำลังโหลด AI Insights')).toBeInTheDocument();
  await waitFor(() => expect(container).toBeEmptyDOMElement());
});

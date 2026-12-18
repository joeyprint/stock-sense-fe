import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { PriceChartProps } from '@/components/ui/PriceChart';
import { ApiError } from '@/lib/api/client';
import { getStockInsight } from '@/lib/api/insights';
import { getCandles, getIndicators, getStock } from '@/lib/api/stocks';
import { addToWatchlist } from '@/lib/api/watchlist';
import { STOCKS_SEARCH_KEY } from '@/hooks/queries/useStocksSearch';
import { makeTestQueryClient, renderWithQuery } from '@/test/renderWithQuery';
import {
  makeCandles,
  makeIndicators,
  makeSearchPage,
  makeStock,
  makeStockDetails,
} from '@/test/stocks';
import { StockDetails } from './StockDetails';

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock('next/link', () => jest.requireActual('@/test/MockLink'));
jest.mock('@/lib/api/stocks', () => ({
  getCandles: jest.fn(),
  getIndicators: jest.fn(),
  getStock: jest.fn(),
}));
// The real one draws on canvas, which jsdom cannot do.
jest.mock('@/components/ui/PriceChart', () => ({
  PriceChart: ({ summary, onExpand, overlays = [], panels = [] }: PriceChartProps) => (
    <figure
      aria-label={summary}
      data-lines={overlays.map(({ key }) => key).join(' ')}
      data-panels={panels.map(({ key }) => key).join(' ')}
    >
      {onExpand && <button onClick={onExpand}>ดูกราฟเต็มจอ</button>}
    </figure>
  ),
}));
jest.mock('@/lib/api/watchlist', () => ({ addToWatchlist: jest.fn() }));
jest.mock('@/lib/api/insights', () => ({ getStockInsight: jest.fn() }));
const get = jest.mocked(getStock);
const getBars = jest.mocked(getCandles);
const getLines = jest.mocked(getIndicators);
const getInsight = jest.mocked(getStockInsight);

beforeEach(() => {
  get.mockReset();
  getInsight.mockReset().mockResolvedValue(null);
  getBars.mockReset().mockImplementation(async (_, range) => makeCandles(range));
  getLines.mockReset().mockImplementation(async (_, range, ids) => makeIndicators(range, [...ids]));
  window.localStorage.clear();
});

it('shows the price, its change, how old it is and the market status', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  expect(screen.getByText('กำลังโหลดข้อมูล NVDA')).toBeInTheDocument();
  // Opens on 1D (Joey, 16 Dec).
  expect(screen.getByText('กำลังโหลดกราฟ 1 วัน…')).toBeInTheDocument();

  expect(await screen.findByText('$128.29')).toBeInTheDocument();
  expect(screen.getByText('NASDAQ · NVDA Corporation')).toBeInTheDocument();
  expect(screen.getByText('ขึ้น 0.76 ดอลลาร์ (0.59 เปอร์เซ็นต์)')).toBeInTheDocument();
  expect(screen.getByText('ราคาเมื่อ 12 ธ.ค. 07:59 น.')).toBeInTheDocument();
  expect(screen.getByText('ตลาดปิด')).toBeInTheDocument();
  expect(screen.queryByText('ล่าช้า 15 นาที')).not.toBeInTheDocument();
});

it('names the company while loading when search already showed it', () => {
  get.mockReturnValue(new Promise(() => {}));
  const queryClient = makeTestQueryClient();
  queryClient.setQueryData(
    [...STOCKS_SEARCH_KEY, 'nv'],
    makeSearchPage([makeStock('NVDL'), makeStock('NVDA')]),
  );
  renderWithQuery(<StockDetails symbol="NVDA" />, queryClient);
  expect(screen.getByText('NASDAQ · NVDA Inc.')).toBeInTheDocument();
});

it('marks a delayed price while the market is open', async () => {
  const stock = makeStockDetails('NVDA');
  get.mockResolvedValue({
    ...stock,
    market: { ...stock.market!, isOpen: true },
    source: { ...stock.source, delayed: true },
  });
  renderWithQuery(<StockDetails symbol="NVDA" />);
  expect(await screen.findByText('ตลาดเปิด')).toBeInTheDocument();
  expect(screen.getByText('ล่าช้า 15 นาที')).toBeInTheDocument();
});

it('still works when the provider has no price, change or market clock', async () => {
  const changes = makeStockDetails('NEW').changes.map((change) => ({
    ...change,
    amount: null,
    percent: null,
  }));
  get.mockResolvedValue(makeStockDetails('NEW', { price: null, market: null, changes }));
  renderWithQuery(<StockDetails symbol="NEW" />);
  expect(await screen.findByText('ยังไม่มีราคา')).toBeInTheDocument();
  const header = screen.getByRole('region', { name: 'ราคา NEW' });
  expect(within(header).getByText('—')).toBeInTheDocument();
  expect(screen.queryByText(/เปอร์เซ็นต์/)).not.toBeInTheDocument();
});

it('fills the star at once when tapped', async () => {
  const user = userEvent.setup();
  get.mockResolvedValue(makeStockDetails('NVDA'));
  jest.mocked(addToWatchlist).mockReturnValue(new Promise(() => {}));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('button', { name: 'เพิ่ม NVDA เข้า Watchlist' }));
  expect(screen.getByRole('button', { name: 'นำ NVDA ออกจาก Watchlist' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(addToWatchlist).toHaveBeenCalledWith('NVDA');
});

it.each([
  { name: 'an unknown ticker', symbol: 'ZZZZ', status: 404, code: 'RESOURCE_NOT_FOUND' as const },
  {
    name: 'something that is no ticker',
    symbol: 'N1',
    status: 400,
    code: 'INVALID_PARAMETER' as const,
  },
])('offers a search for $name', async ({ symbol, status, code }) => {
  get.mockRejectedValue(new ApiError(status, code, 'x'));
  renderWithQuery(<StockDetails symbol={symbol} />);
  expect(await screen.findByRole('heading', { name: `ไม่พบหุ้น “${symbol}”` })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ค้นหาหุ้น' })).toHaveAttribute('href', '/search');
  expect(screen.queryByRole('button', { name: 'ลองใหม่' })).not.toBeInTheDocument();
});

it('can try again after a failure', async () => {
  const user = userEvent.setup();
  get.mockRejectedValueOnce(new ApiError(0, 'NETWORK_ERROR', 'x'));
  get.mockResolvedValue(makeStockDetails('NVDA'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('button', { name: 'ลองใหม่' }));
  await waitFor(() => expect(screen.getByText('$128.29')).toBeInTheDocument());
});

it('changes the period of the chart and of the price change together', async () => {
  const user = userEvent.setup();
  get.mockResolvedValue(makeStockDetails('NVDA'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  expect(await screen.findByRole('figure', { name: 'NVDA 1 วัน ขึ้น 0.59%' })).toBeInTheDocument();
  expect(screen.getByText('แท่งละ 5 นาที')).toBeInTheDocument();
  expect(screen.getByText('ก่อนเปิดและหลังปิดตลาด')).toBeInTheDocument();

  await user.click(screen.getByRole('radio', { name: '1M' }));
  expect(await screen.findByRole('figure', { name: 'NVDA 1 เดือน ลง 26.16%' })).toBeInTheDocument();
  expect(await screen.findByText('แท่งละ 1 วัน')).toBeInTheDocument();

  // Not in the API's changes: worked out from the bars, 100 → 110.
  await user.click(screen.getByRole('radio', { name: '1H' }));
  expect(await screen.findByText('ขึ้น 10.00 ดอลลาร์ (10.00 เปอร์เซ็นต์)')).toBeInTheDocument();
});

it('opens the same chart full screen, with today’s price and its own ranges, and closes it', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  const user = userEvent.setup();
  renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('button', { name: 'ดูกราฟเต็มจอ' }));
  const dialog = screen.getByRole('dialog', { name: /^NVDA 128\.29 ขึ้น 0\.59 เปอร์เซ็นต์/ });
  expect(within(dialog).getByRole('figure', { name: /^NVDA 1 วัน/ })).toBeInTheDocument();
  expect(within(dialog).queryByRole('button', { name: 'ดูกราฟเต็มจอ' })).not.toBeInTheDocument();

  // Two pickers: one for portrait, one in the header for landscape (CSS picks; jsdom shows both).
  await user.click(within(dialog).getAllByRole('radio', { name: '6M' })[0]);
  expect(await within(dialog).findByRole('figure', { name: /^NVDA 6 เดือน/ })).toBeInTheDocument();
  await user.click(within(dialog).getByRole('button', { name: 'ปิด' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

it('keeps the price and the other ranges when one chart fails', async () => {
  const user = userEvent.setup();
  get.mockResolvedValue(makeStockDetails('NVDA'));
  getBars.mockRejectedValueOnce(new ApiError(503, 'SERVICE_UNAVAILABLE', 'x'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  expect(await screen.findByText(/โหลดกราฟ 1 วัน ไม่ได้/)).toBeInTheDocument();
  expect(await screen.findByText('$128.29')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'ลองใหม่' }));
  expect(await screen.findByRole('figure')).toBeInTheDocument();
});

it('lists every period, and the facts about the company', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  const performance = await screen.findByRole('region', { name: 'ผลตอบแทนตามช่วงเวลา' });
  expect(
    within(performance)
      .getAllByRole('term')
      .map((term) => term.textContent),
  ).toEqual(['1 วัน', '1 เดือน', '6 เดือน', '1 ปี', 'ตั้งแต่ต้นปี']);
  // YTD has no reference price.
  expect(within(performance).getAllByRole('definition')[4]).toHaveTextContent('—');

  const company = screen.getByRole('region', { name: 'ข้อมูลบริษัท' });
  expect(within(company).getByText('Semiconductors')).toBeInTheDocument();
  expect(within(company).getByText('$3.13T')).toBeInTheDocument();
  expect(within(company).getByText('22 ม.ค. 1999')).toBeInTheDocument();
  const website = within(company).getByRole('link', { name: /example\.com/ });
  expect(website).toHaveAttribute('href', 'https://www.example.com/');
});

it('shows what is known about an ETF, which has no company profile', async () => {
  get.mockResolvedValue(makeStockDetails('SPY', { type: 'etf', profile: null }));
  renderWithQuery(<StockDetails symbol="SPY" />);
  const fund = await screen.findByRole('region', { name: 'ข้อมูลกองทุน' });
  expect(within(fund).getByText('ETF')).toBeInTheDocument();
  expect(within(fund).getByText('$127.53')).toBeInTheDocument();
  expect(within(fund).queryByText('อุตสาหกรรม')).not.toBeInTheDocument();
});

it('opens the indicator picker for the range on screen', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  const user = userEvent.setup();
  renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('button', { name: 'Indicator' }));
  const dialog = screen.getByRole('dialog', { name: 'เลือก Indicator' });
  expect(within(dialog).getByText('ช่วง 1D ใช้ได้แค่ VWAP')).toBeInTheDocument();
  await user.click(within(dialog).getByRole('button', { name: 'ไม่ใช้ Indicator' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

it('draws the picked indicators, counts them on the button and keeps them for the next visit', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  const user = userEvent.setup();
  const { unmount } = renderWithQuery(<StockDetails symbol="NVDA" />);
  await user.click(await screen.findByRole('radio', { name: '1Y' }));
  await user.click(screen.getByRole('button', { name: 'Indicator' }));
  await user.click(screen.getByRole('button', { name: 'มือใหม่ / DCA' }));
  await user.click(screen.getByRole('button', { name: 'ใช้ 4 ตัว' }));

  expect(getLines).toHaveBeenCalledWith(
    'NVDA',
    '1Y',
    ['ema50', 'ema200', 'rsi14', 'volumeAvg20'],
    expect.anything(),
  );
  const figure = await screen.findByRole('figure', { name: /^NVDA 1 ปี/ });
  await waitFor(() =>
    expect(figure).toHaveAttribute('data-lines', 'ema50.ema ema200.ema volumeAvg20.average'),
  );
  expect(figure).toHaveAttribute('data-panels', 'rsi14');
  // The three EMAs count once, as on J8.
  expect(screen.getByRole('button', { name: 'Indicator 3 ตัว' })).toBeInTheDocument();

  unmount();
  renderWithQuery(<StockDetails symbol="AAPL" />);
  // On 1D, where the starter set has nothing, the button shows no count.
  expect(await screen.findByRole('button', { name: 'Indicator' })).toBeInTheDocument();
  await user.click(await screen.findByRole('radio', { name: '1Y' }));
  expect(await screen.findByRole('button', { name: 'Indicator 3 ตัว' })).toBeInTheDocument();
});

it('shows the signal card only when the stock has a signal', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  const { unmount } = renderWithQuery(<StockDetails symbol="NVDA" />);
  await screen.findByRole('region', { name: 'ผลตอบแทนตามช่วงเวลา' });
  expect(screen.queryByRole('region', { name: 'สัญญาณรวมและแนวโน้ม' })).not.toBeInTheDocument();
  expect(screen.queryByRole('region', { name: 'ความเสี่ยง' })).not.toBeInTheDocument();
  unmount();

  get.mockResolvedValue(
    makeStockDetails('NVDA', {
      signal: {
        asOfDate: '2026-12-11',
        daily: { score: -62, label: 'CAUTION', reasons: [] },
        monthly: null,
        risk: { stopLoss: 104.88, atr: 9.2 },
      },
    }),
  );
  renderWithQuery(<StockDetails symbol="NVDA" />);
  const card = await screen.findByRole('region', { name: 'สัญญาณรวมและแนวโน้ม' });
  expect(within(card).getByRole('button', { name: /^รายวัน ระวัง/ })).toBeInTheDocument();
  const risk = screen.getByRole('region', { name: 'ความเสี่ยง' });
  expect(within(risk).getByText('$104.88')).toBeInTheDocument();
  expect(within(risk).getByText('$9.20')).toBeInTheDocument();
});

it('loads the AI insight apart and shows it under the signal, or nothing when there is none', async () => {
  const signal = {
    asOfDate: '2026-12-16',
    daily: { score: 40, label: 'ADD' as const, reasons: [] },
    monthly: null,
    risk: { stopLoss: 104.88, atr: 9.2 },
  };
  get.mockResolvedValue(makeStockDetails('NVDA', { signal }));
  let answer: (insight: null) => void = () => {};
  getInsight.mockReturnValue(new Promise((resolve) => (answer = resolve)));
  renderWithQuery(<StockDetails symbol="NVDA" />);
  // The rest of the page does not wait for the AI.
  await screen.findByRole('region', { name: 'สัญญาณรวมและแนวโน้ม' });
  expect(screen.getByText('AI กำลังสรุป อาจใช้เวลาสักครู่')).toBeInTheDocument();
  answer(null);
  await waitFor(() => expect(screen.queryByText('AI Insight')).not.toBeInTheDocument());
  expect(getInsight).toHaveBeenCalledWith('NVDA', expect.anything());
});

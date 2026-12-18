import type {
  Candles,
  ChartRange,
  IndicatorRange,
  Indicators,
  StockDetails,
  StockSearchItem,
  StockSearchPage,
} from '@/lib/api/stocks';
import type { WatchlistItem, WatchlistPage } from '@/lib/api/watchlist';

export function makeStock(symbol: string, overrides: Partial<StockSearchItem> = {}) {
  const stock: StockSearchItem = {
    symbol,
    name: `${symbol} Inc.`,
    exchange: 'NASDAQ',
    type: 'stock',
    inWatchlist: false,
    ...overrides,
  };
  return stock;
}

export function makeSearchPage(items: StockSearchItem[]): StockSearchPage {
  return { items, page: 1, pageSize: 10, total: items.length, totalPages: 1 };
}

/** NVDA-like details: up 0.59% today, down over a month, market closed. */
export function makeStockDetails(symbol: string, overrides: Partial<StockDetails> = {}) {
  const stock: StockDetails = {
    symbol,
    name: `${symbol} Corporation`,
    exchange: 'NASDAQ',
    type: 'stock',
    inWatchlist: false,
    // No signal unless a test gives one: under 60 days of history it is null too.
    signal: null,
    profile: {
      industry: 'Semiconductors',
      logoUrl: null,
      website: 'https://www.example.com/',
      marketCap: 3129625883232,
      ipoDate: '1999-01-22',
      asOfTime: '2026-12-09T07:17:01Z',
    },
    price: { last: 128.29, time: '2026-12-12T00:59:00Z', previousClose: 127.53 },
    changes: [
      { range: '1D', amount: 0.76, percent: 0.59 },
      { range: '1M', amount: -45.44, percent: -26.16 },
      { range: '6M', amount: -76.58, percent: -37.38 },
      { range: '1Y', amount: -52.64, percent: -29.09 },
      { range: 'YTD', amount: null, percent: null },
    ],
    market: {
      isOpen: false,
      nextOpen: '2026-12-14T14:30:00Z',
      nextClose: '2026-12-14T21:00:00Z',
    },
    source: { provider: 'alpaca', asOfTime: '2026-12-12T00:59:00Z', delayed: false },
    ...overrides,
  };
  return stock;
}

/** Two bars, 100 → 110. */
export function makeCandles(range: ChartRange, overrides: Partial<Candles> = {}) {
  const intervalMinutes = range === '1H' ? 1 : range === '1D' ? 5 : 1440;
  // 1D: 09:30 New York, inside the regular session that 1D shows.
  const start = (Date.UTC(2026, 11, 10) + (range === '1D' ? 14.5 * 3600000 : 0)) / 1000;
  const candles: Candles = {
    symbol: 'NVDA',
    range,
    intervalMinutes,
    bars: [
      { time: start, open: 100, high: 106, low: 99, close: 105, volume: 5000 },
      {
        time: start + intervalMinutes * 60,
        open: 105,
        high: 111,
        low: 104,
        close: 110,
        volume: 7000,
      },
    ],
    source: { provider: 'alpaca', asOfTime: '2026-12-12T00:59:00Z', delayed: false },
    ...overrides,
  };
  return candles;
}

/** One line per id, at the times of makeCandles. */
export function makeIndicators(range: IndicatorRange, ids: string[]): Indicators {
  const { intervalMinutes, bars, source } = makeCandles(range);
  return {
    symbol: 'NVDA',
    range,
    intervalMinutes: intervalMinutes as Indicators['intervalMinutes'],
    indicators: ids.map((id) => ({
      id,
      placement: 'overlay',
      levels: [],
      zone: null,
      lines: [{ name: id, points: bars.map(({ time }, i) => ({ time, value: i ? 101 : null })) }],
    })),
    source,
  };
}

/** Up 0.59% today. */
export function makeWatchlistItem(symbol: string, overrides: Partial<WatchlistItem> = {}) {
  const item: WatchlistItem = {
    symbol,
    name: `${symbol} Corporation`,
    exchange: 'NASDAQ',
    type: 'stock',
    active: true,
    position: 0,
    addedAt: '2026-12-10T09:12:00Z',
    signal: null,
    quote: {
      last: 128.29,
      time: '2026-12-12T00:59:00Z',
      previousClose: 127.53,
      changePercent: 0.59,
      sparkline: [120, 124, 127.53],
      sparklineDay: [125.1, 126.4, 127.53],
    },
    ...overrides,
  };
  return item;
}

export function makeWatchlistPage(items: WatchlistItem[], overrides: Partial<WatchlistPage> = {}) {
  const page: WatchlistPage = {
    items,
    page: 1,
    pageSize: 10,
    total: items.length,
    totalPages: 1,
    source: { provider: 'alpaca', asOfTime: '2026-12-12T00:59:00Z', delayed: false },
    ...overrides,
  };
  return page;
}

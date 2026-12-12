import type { StockSearchItem, StockSearchPage } from '@/lib/api/stocks';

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

import { act, renderHook } from '@testing-library/react';
import { useRecentSearches } from './useRecentSearches';

beforeEach(() => window.localStorage.clear());
afterEach(() => jest.restoreAllMocks());

it('keeps the last 5 tickers, newest first, without repeats, in every place that shows them', () => {
  const { result } = renderHook(() => useRecentSearches());
  const { result: other } = renderHook(() => useRecentSearches());
  act(() =>
    ['AAPL', 'MSFT', 'AMD', 'VOO', 'NVDA', 'QQQM', 'VOO'].forEach((symbol) =>
      result.current.addRecent(symbol),
    ),
  );
  expect(result.current.recent).toEqual(['VOO', 'QQQM', 'NVDA', 'AMD', 'MSFT']);
  expect(other.current.recent).toEqual(result.current.recent);
});

it.each([
  { name: 'broken JSON', stored: '[oops' },
  { name: 'another shape', stored: '{"a":1}' },
])('starts empty from $name', ({ stored }) => {
  window.localStorage.setItem('stocksense:recent-searches', stored);
  expect(renderHook(() => useRecentSearches()).result.current.recent).toEqual([]);
});

it('does nothing when the browser blocks storage', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  const { result } = renderHook(() => useRecentSearches());
  act(() => result.current.addRecent('NVDA'));
  expect(result.current.recent).toEqual([]);
});

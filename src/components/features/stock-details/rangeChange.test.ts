import { makeCandles, makeStockDetails } from '@/test/stocks';
import { rangeChange } from './rangeChange';

const stock = makeStockDetails('NVDA');

it('takes the change from the API', () => {
  expect(rangeChange('1M', stock, undefined)).toEqual({ amount: -45.44, percent: -26.16 });
});

it('is null when the API has no reference price, or no answer yet', () => {
  expect(rangeChange('YTD', stock, undefined)).toBeNull();
  expect(rangeChange('1D', undefined, undefined)).toBeNull();
});

it('works out 1H from its own bars, never from another range still on screen', () => {
  expect(rangeChange('1H', stock, makeCandles('1H'))).toEqual({ amount: 10, percent: 10 });
  expect(rangeChange('1H', stock, makeCandles('1M'))).toBeNull();
  expect(rangeChange('1H', stock, makeCandles('1H', { bars: [] }))).toBeNull();
});

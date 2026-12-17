import { waitFor } from '@testing-library/react';
import { getStockInsight } from '@/lib/api/insights';
import { renderHookWithQuery } from '@/test/renderWithQuery';
import { useStockInsight } from './useStockInsight';

jest.mock('@/lib/api/insights', () => ({ getStockInsight: jest.fn() }));

it('ends with null data, not an error, when the stock has no insight', async () => {
  jest.mocked(getStockInsight).mockResolvedValue(null);
  const { result } = renderHookWithQuery(() => useStockInsight('NVDA'));
  await waitFor(() => expect(result.current.isSuccess).toBe(true));
  expect(result.current.data).toBeNull();
  expect(getStockInsight).toHaveBeenCalledWith('NVDA', expect.any(AbortSignal));
});

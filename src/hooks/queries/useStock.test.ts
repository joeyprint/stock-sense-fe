import { waitFor } from '@testing-library/react';
import { ApiError } from '@/lib/api/client';
import { getStock } from '@/lib/api/stocks';
import { renderHookWithQuery } from '@/test/renderWithQuery';
import { makeStockDetails } from '@/test/stocks';
import { useStock } from './useStock';

jest.mock('@/lib/api/stocks', () => ({ getStock: jest.fn() }));
const get = jest.mocked(getStock);

it('loads one stock', async () => {
  get.mockResolvedValue(makeStockDetails('NVDA'));
  const { result } = renderHookWithQuery(() => useStock('NVDA'));
  expect(result.current.isPending).toBe(true);
  await waitFor(() => expect(result.current.data?.symbol).toBe('NVDA'));
  expect(get).toHaveBeenCalledWith('NVDA', expect.any(AbortSignal));
});

it('passes on the 404 of an unknown ticker', async () => {
  const notFound = new ApiError(404, 'RESOURCE_NOT_FOUND', 'no active symbol ZZZZ');
  get.mockRejectedValue(notFound);
  const { result } = renderHookWithQuery(() => useStock('ZZZZ'));
  await waitFor(() => expect(result.current.error).toBe(notFound));
});

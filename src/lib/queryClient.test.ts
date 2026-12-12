import { ApiError } from './api/client';
import { makeQueryClient, shouldRetry } from './queryClient';

describe('shouldRetry', () => {
  it.each([400, 401, 404, 409])('does not retry ApiError %i', (status) => {
    expect(shouldRetry(0, new ApiError(status, 'INVALID_PARAMETER', 'x'))).toBe(false);
  });

  it.each([
    ['network', new ApiError(0, 'NETWORK_ERROR', 'x')],
    ['503', new ApiError(503, 'SERVICE_UNAVAILABLE', 'x')],
    ['unknown error', new Error('boom')],
  ])('retries %s once', (_, error) => {
    expect(shouldRetry(0, error)).toBe(true);
    expect(shouldRetry(1, error)).toBe(false);
  });
});

it('makeQueryClient sets the app defaults', () => {
  const { queries, mutations } = makeQueryClient().getDefaultOptions();
  expect(queries?.staleTime).toBe(30000);
  expect(queries?.retry).toBe(shouldRetry);
  expect(mutations?.retry).toBe(false);
});

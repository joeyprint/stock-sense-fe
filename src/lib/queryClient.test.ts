import { ApiError } from './api/client';
import { makeQueryClient, shouldRetry } from './queryClient';

describe('shouldRetry', () => {
  it.each([400, 401, 404, 409])('does not retry ApiError %i', (status) => {
    expect(shouldRetry(0, new ApiError(status, 'INVALID_PARAMETER', 'x'))).toBe(false);
  });

  it.each([
    { name: 'network', error: new ApiError(0, 'NETWORK_ERROR', 'x') },
    { name: '503', error: new ApiError(503, 'SERVICE_UNAVAILABLE', 'x') },
    { name: 'unknown error', error: new Error('boom') },
  ])('retries $name once', ({ error }) => {
    expect(shouldRetry(0, error)).toBe(true);
    expect(shouldRetry(1, error)).toBe(false);
  });
});

it('makeQueryClient sets the app defaults', () => {
  const { queries, mutations } = makeQueryClient().getDefaultOptions();
  expect(queries?.staleTime).toBe(30000);
  expect(queries?.retry).toBe(shouldRetry);
  expect(mutations?.retry).toBe(false);
  expect(queries?.networkMode).toBe('always');
  expect(mutations?.networkMode).toBe('always');
});

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, renderHook } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';

/** A fresh client per test: no retries (failures show at once), no shared cache between tests. */
export function makeTestQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } },
  });
}

function wrapperFor(queryClient: QueryClient) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

export function renderWithQuery(ui: ReactElement, queryClient = makeTestQueryClient()) {
  return { queryClient, ...render(ui, { wrapper: wrapperFor(queryClient) }) };
}

export function renderHookWithQuery<Result>(
  hook: () => Result,
  queryClient = makeTestQueryClient(),
) {
  return { queryClient, ...renderHook(hook, { wrapper: wrapperFor(queryClient) }) };
}

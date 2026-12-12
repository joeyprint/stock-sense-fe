import { screen, waitFor } from '@testing-library/react';
import { useQuery } from '@tanstack/react-query';
import { renderHookWithQuery, renderWithQuery } from './renderWithQuery';

function Greeting() {
  const { data } = useQuery({ queryKey: ['greeting'], queryFn: async () => 'สวัสดี' });
  return <p>{data ?? 'loading'}</p>;
}

it('renderWithQuery provides a QueryClient to components', async () => {
  renderWithQuery(<Greeting />);
  expect(await screen.findByText('สวัสดี')).toBeInTheDocument();
});

it('renderHookWithQuery runs hooks and gives a fresh cache per call', async () => {
  const first = renderHookWithQuery(() => useQuery({ queryKey: ['n'], queryFn: async () => 1 }));
  await waitFor(() => expect(first.result.current.data).toBe(1));

  const second = renderHookWithQuery(() => useQuery({ queryKey: ['n'], queryFn: async () => 2 }));
  await waitFor(() => expect(second.result.current.data).toBe(2));
  expect(second.queryClient).not.toBe(first.queryClient);
});

it('surfaces failures at once (no retries in tests)', async () => {
  const queryFn = jest.fn().mockRejectedValue(new Error('down'));
  const { result } = renderHookWithQuery(() => useQuery({ queryKey: ['fail'], queryFn }));
  await waitFor(() => expect(result.current.isError).toBe(true));
  expect(queryFn).toHaveBeenCalledTimes(1);
});

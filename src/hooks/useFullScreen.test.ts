import { act, renderHook, waitFor } from '@testing-library/react';
import { useCloseOnBack } from './useCloseOnBack';
import { useFullScreen } from './useFullScreen';

const setup = () => {
  window.history.pushState({ page: 'stock' }, '', '/stocks/NVDA');
  const { result } = renderHook(() => {
    const fullScreen = useFullScreen();
    useCloseOnBack(fullScreen.isOpen, fullScreen.close);
    return fullScreen;
  });
  act(() => result.current.open());
  expect(result.current.isOpen).toBe(true);
  return result;
};

it.each([
  { name: 'browser back', leave: () => window.history.back() },
  {
    name: 'its own close',
    leave: (fullScreen: ReturnType<typeof useFullScreen>) => fullScreen.close(),
  },
])('closes with $name, on the same page and with nothing left in history', async ({ leave }) => {
  const result = setup();
  act(() => leave(result.current));
  await waitFor(() => expect(result.current.isOpen).toBe(false));
  expect(window.location.pathname).toBe('/stocks/NVDA');
  expect(window.history.state).toEqual({ page: 'stock' });
});

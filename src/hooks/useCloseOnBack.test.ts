import { act, renderHook } from '@testing-library/react';
import { useCloseOnBack } from './useCloseOnBack';

// Dispatched without fireEvent: its act() would hold back the router's render until after the event.
const pressBack = () => window.dispatchEvent(new PopStateEvent('popstate'));

it('still closes when the router re-renders the pop-up earlier in the same event', () => {
  const onClose = jest.fn();
  // Next registers its listener at startup, so it runs before ours.
  const router = { onPopState: () => {} };
  const routerListener = () => router.onPopState();
  window.addEventListener('popstate', routerListener);
  const { rerender } = renderHook(() => useCloseOnBack(true, () => onClose()));
  router.onPopState = () => act(() => rerender());

  pressBack();
  expect(onClose).toHaveBeenCalledTimes(1);
  window.removeEventListener('popstate', routerListener);
});

it('listens only while open', () => {
  const onClose = jest.fn();
  renderHook(() => useCloseOnBack(false, onClose));
  pressBack();
  expect(onClose).not.toHaveBeenCalled();
});

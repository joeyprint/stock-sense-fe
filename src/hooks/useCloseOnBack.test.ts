import { act, renderHook, waitFor } from '@testing-library/react';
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

describe('with its own history entry', () => {
  const setup = () => {
    window.history.pushState({ page: 'stock' }, '', '/stocks/NVDA');
    const onClose = jest.fn();
    const hook = renderHook(
      ({ open }) => useCloseOnBack(open, () => onClose(), { ownEntry: true }),
      { initialProps: { open: true } },
    );
    expect(window.history.state).toMatchObject({
      page: 'stock',
      stocksenseLayer: expect.any(Number),
    });
    return { ...hook, onClose };
  };

  it('closes on back and stays on the page', async () => {
    const { onClose } = setup();
    act(() => window.history.back());
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    expect(window.location.pathname).toBe('/stocks/NVDA');
    expect(window.history.state).toEqual({ page: 'stock' });
  });

  it('takes its entry off when closed another way, without closing twice', async () => {
    const { rerender, onClose } = setup();
    rerender({ open: false });
    await waitFor(() => expect(window.history.state).toEqual({ page: 'stock' }));
    expect(window.location.pathname).toBe('/stocks/NVDA');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('adds one entry even when React runs the effects twice', () => {
    window.history.pushState({ page: 'stock' }, '', '/stocks/NVDA');
    const before = window.history.length;
    renderHook(() => useCloseOnBack(true, () => {}, { ownEntry: true }), {
      reactStrictMode: true,
    });
    expect(window.history.length).toBe(before + 1);
  });
});

it('closes only the top one when two are open, one over the other', async () => {
  window.history.pushState({ page: 'stock' }, '', '/stocks/NVDA');
  const closed: string[] = [];
  const { rerender } = renderHook(
    ({ top }) => {
      useCloseOnBack(true, () => closed.push('full screen'), { ownEntry: true });
      useCloseOnBack(top, () => closed.push('picker'), { ownEntry: true });
    },
    { initialProps: { top: false } },
  );
  rerender({ top: true });
  act(() => window.history.back());
  await waitFor(() => expect(closed).toEqual(['picker']));
});

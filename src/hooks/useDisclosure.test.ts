import { act, renderHook } from '@testing-library/react';
import { useDisclosure } from './useDisclosure';

it('starts closed, opens and closes', () => {
  const { result } = renderHook(() => useDisclosure());
  expect(result.current.isOpen).toBe(false);
  act(() => result.current.open());
  expect(result.current.isOpen).toBe(true);
  act(() => result.current.close());
  expect(result.current.isOpen).toBe(false);
  act(() => result.current.onOpenChange(true));
  expect(result.current.isOpen).toBe(true);
});

it('can start open', () => {
  expect(renderHook(() => useDisclosure(true)).result.current.isOpen).toBe(true);
});

it('keeps the same functions between renders, so effects and memos do not rerun', () => {
  const { result } = renderHook(() => useDisclosure());
  const { open, close } = result.current;
  act(() => open());
  expect(result.current.open).toBe(open);
  expect(result.current.close).toBe(close);
});

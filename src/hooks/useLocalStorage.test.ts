import { act, renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

const useCount = () => useLocalStorage('count', 0);

beforeEach(() => window.localStorage.clear());
afterEach(() => jest.restoreAllMocks());

it('starts from the initial value, then saves a value or an update as JSON', () => {
  const { result } = renderHook(useCount);
  expect(result.current.value).toBe(0);
  act(() => result.current.setValue(5));
  expect(result.current.value).toBe(5);
  act(() => {
    result.current.setValue((count) => count + 1);
    result.current.setValue((count) => count + 1);
  });
  expect(result.current.value).toBe(7);
  expect(window.localStorage.getItem('count')).toBe('7');
});

it('updates every place that uses the key, and no other key', () => {
  const { result } = renderHook(useCount);
  const { result: same } = renderHook(useCount);
  const { result: other } = renderHook(() => useLocalStorage('other', 0));
  act(() => result.current.setValue(3));
  expect(same.current.value).toBe(3);
  expect(other.current.value).toBe(0);
});

it('follows a change made in another tab', () => {
  const { result } = renderHook(useCount);
  act(() => {
    window.localStorage.setItem('count', '9');
    window.dispatchEvent(new StorageEvent('storage', { key: 'count' }));
  });
  expect(result.current.value).toBe(9);
});

it('uses the initial value when the stored text is not JSON', () => {
  window.localStorage.setItem('count', '[oops');
  expect(renderHook(useCount).result.current.value).toBe(0);
});

it('keeps the initial value when the browser blocks storage', () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  const { result } = renderHook(useCount);
  act(() => result.current.setValue(5));
  expect(result.current.value).toBe(0);
});

import { useCallback, useMemo, useSyncExternalStore, type SetStateAction } from 'react';

const listeners = new Set<() => void>();

// Storage can throw (private mode, blocked cookies); the page must still work without it.
function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parse<T>(stored: string | null, initialValue: T): T {
  if (stored === null) return initialValue;
  try {
    return JSON.parse(stored) as T;
  } catch {
    return initialValue;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener); // other tabs
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

/**
 * State kept in localStorage as JSON, the same in every component and tab that uses the key.
 * Keep initialValue outside the component if it is an object or array. Stored data can be old or
 * edited by hand: use `unknown` as the type and check it when a wrong shape would break the page.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const stored = useSyncExternalStore(
    subscribe,
    () => readStorage(key),
    () => null,
  );
  const value = useMemo(() => parse(stored, initialValue), [stored, initialValue]);
  const setValue = useCallback(
    (next: SetStateAction<T>) => {
      // Read again instead of using `value`, so calls in a row build on each other.
      const current = parse(readStorage(key), initialValue);
      const updated = next instanceof Function ? next(current) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        return;
      }
      listeners.forEach((listener) => listener());
    },
    [key, initialValue],
  );
  return { value, setValue };
}

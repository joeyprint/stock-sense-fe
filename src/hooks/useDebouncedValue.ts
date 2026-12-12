import { useEffect, useState } from 'react';

/** The value once it has stopped changing for `delay` milliseconds. */
export function useDebouncedValue<Value>(value: Value, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

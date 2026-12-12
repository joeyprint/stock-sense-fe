'use client';

import { Search, X } from 'lucide-react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';
import { FIELD_CONTROL, FIELD_FRAME } from './Field';
import { ComboboxPanel, optionId, type ComboboxOption, type SearchStatus } from './ComboboxPanel';

type ComboboxProps = {
  /** What is being searched, read by screen readers, e.g. "ค้นหาหุ้น". */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Results for the current value; debounce and fetching live in the container's query hook. */
  results: ComboboxOption[];
  status: SearchStatus;
  onSelect: (option: ComboboxOption) => void;
  /** Shown as chips while the box is empty. */
  recent?: string[];
  placeholder?: string;
  emptyHint?: string;
  autoFocus?: boolean;
  className?: string;
};

/** Search with suggestions under the box (Hi-fi "Search & Select"), no popup. Any kind of option. */
function Combobox(props: ComboboxProps) {
  const {
    value,
    onValueChange,
    results,
    status,
    onSelect,
    recent = [],
    placeholder = 'ค้นหา',
  } = props;
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const showsResults = open && !!value && status === 'success' && results.length > 0;

  const change = (next: string) => {
    onValueChange(next);
    setActiveIndex(-1);
    setOpen(true);
  };
  const select = (option: ComboboxOption) => {
    onSelect(option);
    setOpen(false);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') return setOpen(false);
    if (!showsResults) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((current) => (current + step + results.length) % results.length);
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      select(results[activeIndex]);
    }
  };

  return (
    <div className={cn('relative', props.className)}>
      <div className={FIELD_FRAME}>
        <Search aria-hidden />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label={props.label}
          aria-expanded={showsResults}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showsResults && activeIndex >= 0 ? optionId(listboxId, activeIndex) : undefined
          }
          autoComplete="off"
          autoFocus={props.autoFocus}
          placeholder={placeholder}
          value={value}
          onChange={(event) => change(event.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className={cn(FIELD_CONTROL, '[&::-webkit-search-cancel-button]:hidden')}
        />
        {value && (
          <button
            type="button"
            aria-label="ล้างคำค้น"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              change('');
              inputRef.current?.focus();
            }}
            className="grid size-8 place-items-center rounded-md hover:bg-primary-50 [&_svg]:size-4"
          >
            <X />
          </button>
        )}
      </div>
      <p aria-live="polite" className="sr-only">
        {value && status === 'success' ? `พบ ${results.length} รายการ` : ''}
      </p>
      {open && (
        <ComboboxPanel
          listboxId={listboxId}
          query={value}
          status={status}
          results={results}
          recent={recent}
          emptyHint={props.emptyHint}
          activeIndex={activeIndex}
          onSelect={select}
          onRecent={change}
          className="absolute inset-x-0 top-full z-30 mt-1"
        />
      )}
    </div>
  );
}

export { Combobox, type ComboboxProps };

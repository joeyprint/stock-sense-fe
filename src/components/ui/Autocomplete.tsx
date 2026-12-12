'use client';

import { useId, useState, type KeyboardEvent, type ReactNode, type Ref } from 'react';
import { useDisclosure } from '@/hooks/useDisclosure';
import { cn } from '@/lib/utils';
import {
  AutocompletePanel,
  optionId,
  type AutocompleteOption,
  type SearchStatus,
} from './AutocompletePanel';
import { SearchField } from './SearchField';

type AutocompleteProps = {
  /** What is being searched, read by screen readers, e.g. "ค้นหาหุ้น". */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Results for the current value; debounce and fetching live in the container's query hook. */
  results: AutocompleteOption[];
  status: SearchStatus;
  onSelect: (option: AutocompleteOption) => void;
  /** Shown as chips while the box is empty. */
  recent?: string[];
  placeholder?: string;
  emptyHint?: string;
  /** Enter picks the first result unless the arrow keys chose another. */
  highlightFirst?: boolean;
  /** On the right of the empty box, e.g. its shortcut key. */
  hint?: ReactNode;
  /** Button at the end of each result, e.g. a star. */
  renderAction?: (option: AutocompleteOption) => ReactNode;
  /** Under the results, e.g. how to use the keys. */
  footer?: ReactNode;
  maxLength?: number;
  autoFocus?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  className?: string;
};

/** Search with suggestions under the box (Hi-fi "Search & Select"), no popup. Any kind of option. */
function Autocomplete({ inputRef, ...props }: AutocompleteProps) {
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
  const { isOpen, open, close } = useDisclosure();
  const [activeIndex, setActiveIndex] = useState(-1);
  const showsResults = isOpen && !!value && status === 'success' && results.length > 0;
  const highlighted = activeIndex < 0 && props.highlightFirst ? 0 : activeIndex;

  const change = (next: string) => {
    onValueChange(next);
    setActiveIndex(-1);
    open();
  };
  const select = (option: AutocompleteOption) => {
    onSelect(option);
    close();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      // First Esc closes the list and keeps the text; browsers clear a search box on the next one.
      if (isOpen) event.preventDefault();
      return close();
    }
    if (!showsResults) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      // Nothing highlighted yet: down starts at the first row, up at the last.
      const from = highlighted < 0 && step < 0 ? 0 : highlighted;
      setActiveIndex((from + step + results.length) % results.length);
    } else if (event.key === 'Enter' && highlighted >= 0) {
      event.preventDefault();
      select(results[highlighted]);
    }
  };

  return (
    <div className={cn('relative', props.className)}>
      <SearchField
        ref={inputRef}
        role="combobox"
        label={props.label}
        aria-expanded={showsResults}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={
          showsResults && highlighted >= 0 ? optionId(listboxId, highlighted) : undefined
        }
        autoFocus={props.autoFocus}
        maxLength={props.maxLength}
        placeholder={placeholder}
        hint={props.hint}
        value={value}
        onValueChange={change}
        onFocus={open}
        onBlur={close}
        onKeyDown={onKeyDown}
      />
      <p aria-live="polite" className="sr-only">
        {value && status === 'success' ? `พบ ${results.length} รายการ` : ''}
      </p>
      {isOpen && (
        <AutocompletePanel
          listboxId={listboxId}
          query={value}
          status={status}
          results={results}
          recent={recent}
          emptyHint={props.emptyHint}
          activeIndex={highlighted}
          renderAction={props.renderAction}
          footer={props.footer}
          onSelect={select}
          onRecent={change}
          className="absolute inset-x-0 top-full z-30 mt-1"
        />
      )}
    </div>
  );
}

export { Autocomplete, type AutocompleteProps };

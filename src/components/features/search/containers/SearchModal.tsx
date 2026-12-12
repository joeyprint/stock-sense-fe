'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { Sheet } from '@/components/ui/Sheet';
import { StockSearchField } from '../components/StockSearchField';
import { SearchResults } from './SearchResults';

type SearchModalState = { open: boolean; openSearch?: () => void };
const SearchModalContext = createContext<SearchModalState>({ open: false });

/** Opens the search modal from any link to /search. Without the provider the link just works. */
export const useSearchModal = () => useContext(SearchModalContext);

/** Tablet search (Hi-fi TSearch): a modal over the current page. */
export function SearchModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const openSearch = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const state = useMemo(() => ({ open, openSearch }), [open, openSearch]);
  return (
    <SearchModalContext value={state}>
      {children}
      <Sheet
        open={open}
        title="ค้นหาหุ้นหรือ ETF"
        variant="modal"
        onClose={close}
        initialFocusRef={inputRef}
        // Pinned near the top, so the box stays put while the results change height.
        className="mt-[min(7.5rem,10dvh)] mb-auto max-h-[85dvh]"
      >
        <SearchModalBody inputRef={inputRef} onOpenStock={close} />
      </Sheet>
    </SearchModalContext>
  );
}

// Its own component: closing the modal unmounts it, so the next search starts empty.
function SearchModalBody({
  inputRef,
  onOpenStock,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  onOpenStock: () => void;
}) {
  const [query, setQuery] = useState('');
  return (
    <div className="flex flex-col gap-4">
      <StockSearchField ref={inputRef} value={query} onValueChange={setQuery} />
      <SearchResults query={query} onQueryChange={setQuery} onOpen={onOpenStock} />
    </div>
  );
}

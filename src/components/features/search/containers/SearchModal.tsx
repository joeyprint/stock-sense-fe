'use client';

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { Sheet } from '@/components/ui/Sheet';
import { useDisclosure } from '@/hooks/useDisclosure';
import { StockSearchField } from '../components/StockSearchField';
import { SearchResults } from './SearchResults';

type SearchModalState = { isOpen: boolean; openSearch?: () => void };
const SearchModalContext = createContext<SearchModalState>({ isOpen: false });

/** Opens the search modal from any link to /search. Without the provider the link just works. */
export const useSearchModal = () => useContext(SearchModalContext);

/** Tablet search (Hi-fi TSearch): a modal over the current page. */
export function SearchModalProvider({ children }: { children: ReactNode }) {
  const { isOpen, open: openSearch, close } = useDisclosure();
  const inputRef = useRef<HTMLInputElement>(null);
  const state = useMemo(() => ({ isOpen, openSearch }), [isOpen, openSearch]);
  return (
    <SearchModalContext value={state}>
      {children}
      <Sheet
        open={isOpen}
        title="ค้นหาหุ้นหรือ ETF"
        variant="modal"
        onClose={close}
        initialFocusRef={inputRef}
        // A result is a link: back from the stock page should land here without a leftover entry.
        backClosesOnly={false}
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

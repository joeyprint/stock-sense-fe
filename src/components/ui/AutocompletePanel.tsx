'use client';

import { useEffect, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  DROPDOWN_DESCRIPTION,
  DROPDOWN_OPTION,
  DROPDOWN_OPTION_ACTIVE,
  DROPDOWN_PANEL,
} from './dropdownStyles';

export type AutocompleteOption = { value: string; label: string; description?: string };
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

type AutocompletePanelProps = {
  listboxId: string;
  query: string;
  status: SearchStatus;
  results: AutocompleteOption[];
  /** Second line when nothing matches, e.g. how to search better. */
  emptyHint?: string;
  recent: string[];
  activeIndex: number;
  /** Optional so a static preview can render one state of the dropdown. */
  onSelect?: (option: AutocompleteOption) => void;
  onRecent?: (query: string) => void;
  /** Button at the end of a row, e.g. a star. Keep it out of the tab order: focus stays in the box. */
  renderAction?: (option: AutocompleteOption) => ReactNode;
  footer?: ReactNode;
  className?: string;
};

export const optionId = (listboxId: string, index: number) => `${listboxId}-option-${index}`;

/** Bold the part of the label that matches what was typed. */
function Highlight({ label, query }: { label: string; query: string }) {
  const matches = query && label.toLowerCase().startsWith(query.toLowerCase());
  if (!matches) return <>{label}</>;
  return (
    <>
      <b>{label.slice(0, query.length)}</b>
      {label.slice(query.length)}
    </>
  );
}

/** What shows under the search box: recent searches, loading, not found, error or results. */
export function AutocompletePanel(props: AutocompletePanelProps) {
  const { listboxId, query, status, results, recent, activeIndex, onSelect, onRecent, className } =
    props;
  const emptyHint = props.emptyHint ?? 'ลองพิมพ์คำอื่น';
  const frame = cn(DROPDOWN_PANEL, className);

  // Keep the row picked with the arrow keys in view when the list scrolls.
  const activeId = activeIndex >= 0 ? optionId(listboxId, activeIndex) : undefined;
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' });
  }, [activeId]);

  if (!query.trim()) {
    if (recent.length === 0) return null;
    return (
      <div className={cn(frame, 'flex flex-wrap items-center gap-2 px-3 py-2')}>
        <span className="text-cap font-bold text-muted-foreground">ล่าสุด</span>
        {recent.map((item) => (
          <button
            key={item}
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onRecent?.(item)}
            className="h-8 rounded-full bg-primary-50 px-3 text-small font-bold text-primary-800 hover:bg-primary-100"
          >
            {item}
          </button>
        ))}
      </div>
    );
  }
  if (status === 'loading') {
    return (
      <div className={cn(frame, 'space-y-2 p-3')} aria-busy="true" aria-label="กำลังค้นหา">
        <div className="h-3 w-full animate-pulse rounded-full bg-gray-100 motion-reduce:animate-none" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-gray-100 motion-reduce:animate-none" />
      </div>
    );
  }
  if (status === 'error') {
    return <p className={cn(frame, 'p-3 text-small text-error-700')}>ค้นหาไม่ได้ตอนนี้ ลองใหม่อีกครั้ง</p>;
  }
  if (results.length === 0) {
    return (
      <div className={cn(frame, 'p-3 text-center')}>
        <p className="text-small font-bold">ไม่พบ &quot;{query}&quot;</p>
        <p className="text-cap text-muted-foreground">{emptyHint}</p>
      </div>
    );
  }
  return (
    <div className={frame}>
      <ul
        id={listboxId}
        role="listbox"
        aria-label="ผลการค้นหา"
        className="max-h-[calc(100dvh-12rem)] overflow-y-auto"
      >
        {results.map((option, index) => (
          <li
            key={option.value}
            id={optionId(listboxId, index)}
            role="option"
            aria-selected={index === activeIndex}
            aria-label={option.description ? `${option.label} ${option.description}` : option.label}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect?.(option)}
            className={cn(DROPDOWN_OPTION, index === activeIndex && DROPDOWN_OPTION_ACTIVE)}
          >
            <span className="min-w-14 shrink-0">
              <Highlight label={option.label} query={query} />
            </span>
            {option.description && (
              <span className={DROPDOWN_DESCRIPTION}>{option.description}</span>
            )}
            {props.renderAction && (
              <span className="-mr-2 ml-auto" onClick={(event) => event.stopPropagation()}>
                {props.renderAction(option)}
              </span>
            )}
          </li>
        ))}
      </ul>
      {props.footer && (
        <div className="mt-1 border-t border-primary-100 px-3 pt-2 pb-1 text-cap text-muted-foreground">
          {props.footer}
        </div>
      )}
    </div>
  );
}

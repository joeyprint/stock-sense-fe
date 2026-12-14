import { SearchIcon, XIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { FIELD_CONTROL, FIELD_FRAME } from './Field';

type SearchFieldProps = Omit<ComponentProps<'input'>, 'type' | 'value' | 'onChange'> & {
  /** What is being searched, read by screen readers, e.g. "ค้นหาหุ้น". */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Shown on the right while empty, e.g. a shortcut key. */
  hint?: ReactNode;
};

/** Search box with a clear button. Autocomplete adds suggestions under it. */
export function SearchField({
  label,
  value,
  onValueChange,
  hint,
  className,
  ...props
}: SearchFieldProps) {
  return (
    <div className={cn(FIELD_FRAME, className)}>
      <SearchIcon aria-hidden />
      <input
        type="search"
        aria-label={label}
        autoComplete="off"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        {...props}
        className={cn(FIELD_CONTROL, '[&::-webkit-search-cancel-button]:hidden')}
      />
      {!value && hint}
      {value && (
        <button
          type="button"
          aria-label="ล้างคำค้น"
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => {
            onValueChange('');
            event.currentTarget.parentElement?.querySelector('input')?.focus();
          }}
          className="tap-target grid size-8 place-items-center rounded-md hover:bg-primary-50 [&_svg]:size-4"
        >
          <XIcon />
        </button>
      )}
    </div>
  );
}

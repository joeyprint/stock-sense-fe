'use client';

import { ToggleGroup } from 'radix-ui';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { FOCUS_OUTLINE } from './Checkbox';

type SegmentedProps = {
  /** 2–5 short options, e.g. ['1D', '1W', '1M', '1Y', 'ALL']. */
  options: string[];
  /** What the options switch, read by screen readers, e.g. "ช่วงเวลากราฟ". */
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
  className?: string;
};

/** Switch a view in place. One option is always selected; arrow keys move between them. */
function Segmented({
  options,
  label,
  value,
  defaultValue,
  onChange,
  size = 'md',
  className,
}: SegmentedProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? options[0]);
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value ?? uncontrolledValue}
      onValueChange={(next) => {
        // Radix clears the value when the selected item is pressed again; keep one selected.
        if (!next) return;
        setUncontrolledValue(next);
        onChange?.(next);
      }}
      className={cn(
        'grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-primary-100 p-1',
        className,
      )}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option}
          value={option}
          className={cn(
            'rounded-md px-3 text-small font-bold whitespace-nowrap text-primary-700 transition-colors hover:text-primary-900',
            'data-[state=on]:bg-white data-[state=on]:text-primary-900 data-[state=on]:shadow-raised',
            size === 'md' ? 'tap-target h-10' : 'h-8',
            FOCUS_OUTLINE,
          )}
        >
          {option}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

export { Segmented, type SegmentedProps };

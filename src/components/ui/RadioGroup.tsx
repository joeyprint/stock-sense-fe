'use client';

import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { FOCUS_OUTLINE, SELECTION_ROW } from './Checkbox';

type RadioGroupProps = Omit<
  ComponentProps<typeof RadioGroupPrimitive.Root>,
  'onValueChange' | 'onChange'
> & {
  /** Question the group answers, read by screen readers. Shown unless hideLegend. */
  legend: string;
  hideLegend?: boolean;
  options: { value: string; label: string; disabled?: boolean }[];
  onChange?: (value: string) => void;
};

/** Pick exactly one, e.g. ซื้อ / ขาย. Arrow keys move between options. */
function RadioGroup({
  legend,
  hideLegend,
  options,
  onChange,
  className,
  ...props
}: RadioGroupProps) {
  return (
    <fieldset className={className}>
      <legend className={hideLegend ? 'sr-only' : 'text-small font-bold'}>{legend}</legend>
      <RadioGroupPrimitive.Root onValueChange={onChange} {...props}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(SELECTION_ROW, option.disabled ? 'text-gray-500' : 'cursor-pointer')}
          >
            <RadioGroupPrimitive.Item
              value={option.value}
              disabled={option.disabled}
              className={cn(
                'group grid size-5 shrink-0 place-items-center rounded-full border-2 border-primary-600',
                'data-[state=checked]:border-primary-500 disabled:border-gray-300 disabled:data-[state=checked]:border-gray-300',
                FOCUS_OUTLINE,
              )}
            >
              <RadioGroupPrimitive.Indicator className="block size-2.5 rounded-full bg-primary-500 group-disabled:bg-gray-300" />
            </RadioGroupPrimitive.Item>
            {option.label}
          </label>
        ))}
      </RadioGroupPrimitive.Root>
    </fieldset>
  );
}

export { RadioGroup, type RadioGroupProps };

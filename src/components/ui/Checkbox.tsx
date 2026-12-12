'use client';

import { CheckIcon, MinusIcon } from 'lucide-react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

// Shared by Checkbox, RadioGroup and Switch: 48px tall row, 12px between control and label.
export const SELECTION_ROW = 'flex min-h-12 items-center gap-3 text-body';
export const FOCUS_OUTLINE =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700';

type CheckboxProps = Omit<
  ComponentProps<typeof CheckboxPrimitive.Root>,
  'checked' | 'onCheckedChange' | 'onChange'
> & {
  label: string;
  /** 'mixed' = some of a group is ticked (e.g. "ทั้งหมด"). */
  checked?: boolean | 'mixed';
  onChange?: (checked: boolean) => void;
};

function Checkbox({ label, checked, onChange, disabled, className, ...props }: CheckboxProps) {
  return (
    <label className={cn(SELECTION_ROW, disabled ? 'text-gray-500' : 'cursor-pointer', className)}>
      <CheckboxPrimitive.Root
        checked={checked === 'mixed' ? 'indeterminate' : checked}
        onCheckedChange={(value) => onChange?.(value === true)}
        disabled={disabled}
        className={cn(
          'group grid size-5 shrink-0 place-items-center rounded-sm border-2 border-primary-600 text-primary-900',
          'data-[state=checked]:border-primary-500 data-[state=checked]:bg-primary-500',
          'data-[state=indeterminate]:border-primary-500 data-[state=indeterminate]:bg-primary-500',
          // Not just disabled: on its own it loses to the two state classes above.
          'disabled:border-gray-300 disabled:not-data-[state=unchecked]:border-gray-300 disabled:not-data-[state=unchecked]:bg-gray-300',
          FOCUS_OUTLINE,
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator>
          <CheckIcon className="size-3.5 group-data-[state=indeterminate]:hidden" strokeWidth={3} />
          <MinusIcon
            className="hidden size-3.5 group-data-[state=indeterminate]:block"
            strokeWidth={3}
          />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label}
    </label>
  );
}

export { Checkbox, type CheckboxProps };

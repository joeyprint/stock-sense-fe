'use client';

import { Switch as SwitchPrimitive } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { FOCUS_OUTLINE, SELECTION_ROW } from './Checkbox';

type SwitchProps = Omit<
  ComponentProps<typeof SwitchPrimitive.Root>,
  'onCheckedChange' | 'onChange'
> & {
  label: string;
  onChange?: (checked: boolean) => void;
};

/** On/off that takes effect at once (no save button). In a form that needs saving, use Checkbox. */
function Switch({ label, onChange, disabled, className, ...props }: SwitchProps) {
  return (
    <label className={cn(SELECTION_ROW, disabled ? 'text-gray-500' : 'cursor-pointer', className)}>
      <SwitchPrimitive.Root
        onCheckedChange={onChange}
        disabled={disabled}
        className={cn(
          'inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-gray-300 transition-colors motion-reduce:transition-none',
          'data-[state=checked]:bg-primary-500 disabled:data-[state=checked]:bg-gray-300',
          FOCUS_OUTLINE,
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb className="block size-5 translate-x-0.5 rounded-full bg-white shadow-raised transition-transform motion-reduce:transition-none data-[state=checked]:translate-x-5.5" />
      </SwitchPrimitive.Root>
      {label}
    </label>
  );
}

export { Switch, type SwitchProps };

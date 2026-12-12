'use client';

import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { Select as SelectPrimitive } from 'radix-ui';
import { useId, type FocusEventHandler, type Ref } from 'react';
import { cn } from '@/lib/utils';
import { DROPDOWN_DESCRIPTION, DROPDOWN_OPTION, DROPDOWN_PANEL } from './dropdownStyles';
import { Field } from './Field';

type SelectFieldProps = {
  label: string;
  /** Up to 7 options (Hi-fi). The open list looks the same as Autocomplete suggestions. */
  options: { value: string; label: string; description?: string }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: FocusEventHandler<HTMLButtonElement>;
  placeholder?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  ref?: Ref<HTMLButtonElement>;
  className?: string;
};

function SelectField({
  label,
  options,
  onChange,
  onBlur,
  placeholder = 'เลือก',
  helper,
  error,
  id,
  ref,
  className,
  ...props
}: SelectFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-message`;
  return (
    <Field
      inputId={inputId}
      messageId={messageId}
      label={label}
      helper={helper}
      error={error}
      disabled={props.disabled}
      className={className}
    >
      <SelectPrimitive.Root {...props} onValueChange={onChange}>
        {/* -mx-3 px-3: the trigger covers the whole frame, so the list lines up with it. */}
        <SelectPrimitive.Trigger
          id={inputId}
          ref={ref}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helper ? messageId : undefined}
          className="-mx-3 flex h-full min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 px-3 text-left text-body text-foreground outline-none disabled:cursor-not-allowed disabled:text-gray-500 data-placeholder:text-gray-500"
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <ChevronDownIcon className="text-primary-700" aria-hidden />
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className={cn(
              DROPDOWN_PANEL,
              'z-30 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-y-auto',
            )}
          >
            <SelectPrimitive.Viewport>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  // Literal class (Tailwind must see it): same fill as DROPDOWN_OPTION_ACTIVE.
                  className={cn(
                    DROPDOWN_OPTION,
                    'data-highlighted:bg-primary-50 data-[state=checked]:font-bold',
                  )}
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  {option.description && (
                    <span className={DROPDOWN_DESCRIPTION}>{option.description}</span>
                  )}
                  <SelectPrimitive.ItemIndicator className="ml-auto text-primary-700">
                    <CheckIcon className="size-4.5" aria-hidden />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </Field>
  );
}

export { SelectField, type SelectFieldProps };

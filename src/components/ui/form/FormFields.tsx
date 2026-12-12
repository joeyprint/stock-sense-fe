'use client';

import {
  useController,
  useFormContext,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from 'react-hook-form';
import { Checkbox, type CheckboxProps } from '../Checkbox';
import { RadioGroup, type RadioGroupProps } from '../RadioGroup';
import { Segmented, type SegmentedProps } from '../Segmented';
import { SelectField, type SelectFieldProps } from '../SelectField';
import { Switch, type SwitchProps } from '../Switch';
import { TextField, type TextFieldProps } from '../TextField';
import { useFieldError } from './useFieldError';

// Each Form*Field = the base component + `name` (+ optional `rules`), wired to the nearest <Form>.
type Connected<Values extends FieldValues, Props> = Omit<
  Props,
  'name' | 'value' | 'defaultValue' | 'checked' | 'defaultChecked' | 'onChange' | 'error'
> & {
  name: Path<Values>;
  rules?: RegisterOptions<Values, Path<Values>>;
};

/** Native inputs register directly (uncontrolled, no re-render per keystroke). */
export function FormTextField<Values extends FieldValues>({
  name,
  rules,
  ...props
}: Connected<Values, TextFieldProps>) {
  const { register } = useFormContext<Values>();
  return <TextField {...props} {...register(name, rules)} error={useFieldError<Values>(name)} />;
}

export function FormSelectField<Values extends FieldValues>({
  name,
  rules,
  ...props
}: Connected<Values, SelectFieldProps>) {
  const {
    field: { ref, value, onChange, onBlur },
  } = useController<Values>({ name, rules });
  const error = useFieldError<Values>(name);
  return (
    <SelectField
      {...props}
      ref={ref}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
    />
  );
}

/** Radix controls (incl. SelectField) are buttons, so they go through useController. */
export function FormCheckbox<Values extends FieldValues>({
  name,
  rules,
  ...props
}: Connected<Values, CheckboxProps>) {
  const {
    field: { ref, value, onChange, onBlur },
  } = useController<Values>({ name, rules });
  return (
    <Checkbox
      {...props}
      ref={ref}
      name={name}
      checked={!!value}
      onChange={onChange}
      onBlur={onBlur}
    />
  );
}

export function FormSwitch<Values extends FieldValues>({
  name,
  rules,
  ...props
}: Connected<Values, SwitchProps>) {
  const {
    field: { ref, value, onChange, onBlur },
  } = useController<Values>({ name, rules });
  return (
    <Switch
      {...props}
      ref={ref}
      name={name}
      checked={!!value}
      onChange={onChange}
      onBlur={onBlur}
    />
  );
}

export function FormRadioGroup<Values extends FieldValues>({
  name,
  rules,
  ...props
}: Connected<Values, RadioGroupProps>) {
  const {
    field: { value, onChange },
  } = useController<Values>({ name, rules });
  return <RadioGroup {...props} name={name} value={value ?? ''} onChange={onChange} />;
}

export function FormSegmented<Values extends FieldValues>({
  name,
  rules,
  ...props
}: Connected<Values, SegmentedProps>) {
  const {
    field: { value, onChange },
  } = useController<Values>({ name, rules });
  return <Segmented {...props} value={value} onChange={onChange} />;
}

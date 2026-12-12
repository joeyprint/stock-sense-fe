import { get, useFormState, type FieldError, type FieldValues, type Path } from 'react-hook-form';

/** The current error message of one field, re-rendering only when that field's error changes. */
export function useFieldError<Values extends FieldValues>(name: Path<Values>) {
  const { errors } = useFormState<Values>({ name });
  const message = (get(errors, name) as FieldError | undefined)?.message;
  return typeof message === 'string' ? message : undefined;
}

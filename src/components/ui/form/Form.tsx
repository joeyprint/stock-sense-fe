'use client';

import type { ComponentProps } from 'react';
import {
  FormProvider,
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';

type FormProps<Values extends FieldValues> = Omit<ComponentProps<'form'>, 'onSubmit'> & {
  /** From useForm() in the container, so it keeps watch / reset / setError. */
  form: UseFormReturn<Values>;
  onSubmit: SubmitHandler<Values>;
};

/**
 * Smart form (react-hook-form): every Form*Field inside, at any depth, connects itself by `name`.
 * noValidate: rules run in react-hook-form and show our own error text, not the browser bubble.
 */
export function Form<Values extends FieldValues>({
  form,
  onSubmit,
  children,
  ...props
}: FormProps<Values>) {
  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} {...props}>
        {children}
      </form>
    </FormProvider>
  );
}

import type Link from 'next/link';
import type { ComponentProps } from 'react';

/** next/link for tests: calls onClick and onNavigate, and never leaves the page (jsdom can't). */
export default function MockLink({
  onClick,
  onNavigate,
  href,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <a
      {...props}
      href={String(href)}
      onClick={(event) => {
        onClick?.(event);
        onNavigate?.({ preventDefault: () => {} });
        event.preventDefault();
      }}
    />
  );
}

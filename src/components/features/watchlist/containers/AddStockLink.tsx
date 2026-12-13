'use client';

import { PlusIcon } from 'lucide-react';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useSearchModal } from '@/components/features/search/containers/SearchModal';
import { Button } from '@/components/ui/Button';

type AddStockLinkProps = Pick<ComponentProps<typeof Button>, 'variant' | 'className'> & {
  label: string;
};

/** Goes to search: its own page on phones, a modal over this page from tablet up. */
export function AddStockLink({ label, ...buttonProps }: AddStockLinkProps) {
  const { openSearch } = useSearchModal();
  return (
    <Button asChild size="lg" {...buttonProps}>
      <Link
        href="/search"
        onNavigate={(event) => {
          // md. Read at the tap, not while rendering, so the HTML is the same on every screen.
          if (!openSearch || !window.matchMedia('(min-width: 48rem)').matches) return;
          event.preventDefault();
          openSearch();
        }}
      >
        <PlusIcon aria-hidden />
        {label}
      </Link>
    </Button>
  );
}

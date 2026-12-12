'use client';

import { XIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { iconButtonVariants } from '@/components/ui/IconButton';

declare global {
  interface Window {
    /** Navigation API: not in TypeScript's types yet, nor in older browsers. */
    navigation?: { canGoBack: boolean };
  }
}

/** Leaves the chat page for the page it was opened from, or Overview when opened directly. */
export function CloseChatLink() {
  const router = useRouter();
  return (
    <Link
      href="/"
      aria-label="ปิดแชท"
      className={iconButtonVariants()}
      onNavigate={(event) => {
        // canGoBack only counts pages of this site, so closing never leaves the app.
        if (!window.navigation?.canGoBack) return;
        event.preventDefault();
        router.back();
      }}
    >
      <XIcon aria-hidden />
    </Link>
  );
}

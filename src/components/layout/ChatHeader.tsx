import { SparklesIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ChatHeaderProps = {
  /** h1 on the chat page, h2 in the desktop panel. */
  heading: 'h1' | 'h2';
  closeButton: ReactNode;
  className?: string;
};

export function ChatHeader({ heading: Heading, closeButton, className }: ChatHeaderProps) {
  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center justify-between border-b border-border bg-white pr-2 pl-4',
        className,
      )}
    >
      <Heading className="flex items-center gap-3 text-body font-bold">
        <span className="grid size-10 place-items-center rounded-lg bg-secondary-50 text-secondary-500">
          <SparklesIcon className="size-5" aria-hidden />
        </span>
        ผู้ช่วย AI
      </Heading>
      {closeButton}
    </header>
  );
}

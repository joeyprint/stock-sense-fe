import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Page heading of a library page: eyebrow, title, one-line summary (Hi-fi DS boards). */
export function DocHeader({ title, summary }: { title: string; summary: ReactNode }) {
  return (
    <header className="border-b border-border pb-8">
      <p className="text-cap font-bold tracking-wider text-primary-700 uppercase">
        Component library
      </p>
      <h1 className="mt-2 text-h2 lg:text-h1">{title}</h1>
      <p className="mt-2 max-w-2xl text-small text-muted-foreground lg:text-body">{summary}</p>
    </header>
  );
}

export function DocSection({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 lg:scroll-mt-12">
      <h2 id={`${id}-title`} className="text-h3 lg:text-h2">
        {title}
      </h2>
      {note && <p className="mt-1 max-w-3xl text-small text-muted-foreground">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Small titled group of examples inside a section (Hi-fi DS boards). */
export function DocGroup({
  title,
  note,
  className,
  children,
}: {
  title: string;
  note?: string;
  /** How the examples line up; a wrapping row by default. */
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-cap font-bold">{title}</h3>
      <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>
      {note && <p className="text-cap text-muted-foreground">{note}</p>}
    </div>
  );
}

/** Small rounded label used in the library only (the real Chip comes with "Chip & Signal"). */
export function Pill({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center rounded-full px-2 text-cap font-bold whitespace-nowrap',
        className,
      )}
    >
      {children}
    </span>
  );
}

import { ArrowLeftIcon, ArrowRightIcon, ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import { findComponent } from '../../catalog';

export const DOC_TABS = [
  { id: 'example', label: 'ตัวอย่าง' },
  { id: 'anatomy', label: 'Anatomy' },
  { id: 'variants', label: 'Variants' },
  { id: 'states', label: 'States' },
  { id: 'spec', label: 'สเปก & Token' },
  { id: 'usage', label: 'การใช้งาน' },
  { id: 'a11y', label: 'Accessibility' },
  { id: 'dev', label: 'สำหรับ Dev' },
];

/** Breadcrumb "Components › Actions › Button". */
export function Breadcrumb({ name }: { name: string }) {
  return (
    <nav aria-label="breadcrumb" className="flex items-center gap-1 text-small text-primary-700">
      <span>Components</span>
      <ChevronRightIcon className="size-4" aria-hidden />
      <span>{findComponent(name)?.group}</span>
      <ChevronRightIcon className="size-4" aria-hidden />
      <span aria-current="page" className="font-bold text-foreground">
        {name}
      </span>
    </nav>
  );
}

/** Jump links to the sections; scrolls sideways on small screens. */
export function DocTabs({ hasStates = true }: { hasStates?: boolean }) {
  return (
    <nav aria-label="หัวข้อในหน้า" className="-mx-4 overflow-x-auto border-b border-border px-4">
      <ul className="flex gap-1">
        {DOC_TABS.filter(({ id }) => hasStates || id !== 'states').map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block border-b-2 border-transparent px-3 py-3 text-small whitespace-nowrap text-muted-foreground hover:border-primary-500 hover:text-foreground"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Chip per related component: a link when built, plain text when planned. */
export function Related({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => {
        const href = findComponent(name)?.href;
        const pillClasses = 'inline-flex h-8 items-center rounded-full px-3 text-small font-bold';
        return (
          <li key={name}>
            {href ? (
              <Link
                href={href}
                className={`${pillClasses} bg-primary-50 text-primary-800 hover:bg-primary-100`}
              >
                {name}
              </Link>
            ) : (
              <span className={`${pillClasses} bg-gray-100 text-gray-600`}>{name} · ยังไม่ทำ</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function PrevNext({ prev, next }: { prev?: string; next?: string }) {
  const card = (name: string | undefined, direction: 'prev' | 'next') => {
    if (!name) return <span />;
    const href = findComponent(name)?.href;
    const body = (
      <>
        <span
          className={`flex items-center gap-1 text-cap text-muted-foreground ${direction === 'next' ? 'justify-end' : ''}`}
        >
          {direction === 'prev' && <ArrowLeftIcon className="size-3.5" aria-hidden />}
          {direction === 'prev' ? 'ก่อนหน้า' : 'ถัดไป'}
          {direction === 'next' && <ArrowRightIcon className="size-3.5" aria-hidden />}
        </span>
        <span className="text-body font-bold">{name}</span>
        {!href && <span className="block text-cap text-gray-500">ยังไม่ทำ</span>}
      </>
    );
    const cardClasses = `block rounded-xl border border-border bg-card p-4 ${direction === 'next' ? 'text-right' : ''}`;
    return href ? (
      <Link href={href} className={`${cardClasses} hover:border-primary-300`}>
        {body}
      </Link>
    ) : (
      <div className={cardClasses}>{body}</div>
    );
  };
  return (
    <div className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
      {card(prev, 'prev')}
      {card(next, 'next')}
    </div>
  );
}

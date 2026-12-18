import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { HelpScale } from '../helpScales';
import { TONE_CLASSES, type LessonContent } from '../lessonContent';

type IndicatorHelpProps = {
  /** The group's question, e.g. "ร้อนเกินไปไหม". */
  group: string;
  content: LessonContent;
  lessonSlug: string;
  scale?: HelpScale;
  /** Today's value on the scale, when known. */
  now?: { symbol: string; value: number };
  /** Opens the lesson instead of the plain link, e.g. to close the panels first. New-tab clicks still use the link. */
  onReadLesson?: (href: string) => void;
};

/** The "?" panel's body (Hi-fi J6 · 2): what it is, its scale, how to read it, and the full lesson. */
export function IndicatorHelp({
  group,
  content,
  lessonSlug,
  scale,
  now,
  onReadLesson,
}: IndicatorHelpProps) {
  const href = `/learn/${lessonSlug}`;
  const edges = scale && [0, ...scale.marks, 100];
  return (
    <div className="flex flex-col gap-4">
      <span className="self-start rounded-full bg-primary-100 px-3 py-1 text-cap font-bold text-primary-800">
        {group}
      </span>
      <p>{content.intro}</p>
      {scale && edges && (
        <div className="rounded-lg bg-primary-50 p-4">
          <div className="relative">
            <div
              aria-hidden
              className="grid h-3.5 overflow-hidden rounded-lg"
              style={{
                gridTemplateColumns: scale.zones
                  .map((_, index) => `${edges[index + 1] - edges[index]}fr`)
                  .join(' '),
              }}
            >
              {scale.zones.map((tone, index) => (
                <div key={index} className={TONE_CLASSES[tone]} />
              ))}
            </div>
            {now && (
              <div
                aria-hidden
                className="absolute -top-1.5 h-6.5 w-1 -translate-x-1/2 rounded-sm bg-primary-900"
                style={{ left: `${Math.min(100, Math.max(0, now.value))}%` }}
              />
            )}
          </div>
          <div aria-hidden className="relative mt-2 h-5 text-cap text-primary-700 tabular-nums">
            {edges.map((edge) => (
              <span
                key={edge}
                className={cn(
                  'absolute',
                  edge === 100 ? '-translate-x-full' : edge && '-translate-x-1/2',
                )}
                style={{ left: `${edge}%` }}
              >
                {edge}
              </span>
            ))}
          </div>
          {now && (
            <p className="mt-2 text-center text-small">
              <strong>
                {now.symbol} ตอนนี้ {Math.round(now.value)}
              </strong>{' '}
              = {scale.describe(now.value)}
            </p>
          )}
        </div>
      )}
      <ul className="flex flex-col gap-2 text-small">
        {content.read.map(({ tone, tag, text }) => (
          <li key={tag} className="flex items-center gap-2">
            <span
              className={cn(
                'min-w-16 shrink-0 rounded-full px-3 py-1 text-center font-bold',
                TONE_CLASSES[tone],
              )}
            >
              {tag}
            </span>
            {text}
          </li>
        ))}
      </ul>
      {/* shortcut: no "ถาม AI" yet; it comes with the chat (Phase 2 later), then it sits left of this. */}
      <Link
        href={href}
        onClick={(event) => {
          if (!onReadLesson || event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          onReadLesson(href);
        }}
        className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
      >
        อ่านเต็ม
        <ChevronRightIcon aria-hidden />
      </Link>
    </div>
  );
}

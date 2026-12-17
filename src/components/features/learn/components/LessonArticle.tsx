import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  LibraryIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { LessonContents } from './LessonContents';
import { LESSON_PARTS, type LessonContent, type ReadTone } from '../lessonContent';

/** A neighbouring lesson for the cards at the end; none: the card goes back to every lesson. */
export type LessonLink = { slug: string; title: string; tagline: string; number: number };

type LessonArticleProps = {
  title: string;
  /** Over the title, e.g. "เริ่มที่นี่ · บทที่ 0". */
  badge: string;
  content: LessonContent;
  previous?: LessonLink;
  next?: LessonLink;
  /** Every other lesson, for the desktop side panel. */
  others: { slug: string; title: string }[];
};

// The Signal chip's colours (Hi-fi .sig up / hold / dn / chip).
const TONES: Record<ReadTone, string> = {
  up: 'bg-up-bg text-up',
  hold: 'bg-warning-50 text-warning-800',
  dn: 'bg-dn-bg text-dn',
  plain: 'bg-primary-100 text-primary-800',
};

function Part({ index, children }: { index: number; children: ReactNode }) {
  const { id, title } = LESSON_PARTS[index];
  return (
    <section aria-labelledby={id} className="flex scroll-mt-20 flex-col gap-4" id={`part-${id}`}>
      <h2 id={id} className="flex items-center gap-2 text-sub">
        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-small font-bold text-primary-800 tabular-nums">
          {index + 1}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function NeighbourCard({ lesson, side }: { lesson?: LessonLink; side: 'previous' | 'next' }) {
  const isNext = side === 'next';
  const Arrow = isNext ? ChevronRightIcon : ChevronLeftIcon;
  const caption = lesson
    ? `${isNext ? 'บทถัดไป' : 'บทก่อนหน้า'} · บทที่ ${lesson.number}`
    : isNext
      ? 'นี่คือบทสุดท้าย'
      : 'นี่คือบทแรก';
  return (
    <Card
      asChild
      interactive
      className={cn(
        'flex min-h-16 min-w-0 flex-1 items-center gap-2 px-4 py-3 xl:gap-3 xl:p-4',
        isNext && 'flex-row-reverse text-right',
      )}
    >
      <Link href={lesson ? `/learn/${lesson.slug}` : '/learn'}>
        <Arrow aria-hidden className="size-5 shrink-0 text-primary-700" />
        {!lesson && (
          <span className="hidden size-10 shrink-0 place-items-center rounded-lg bg-primary-100 text-primary-800 xl:grid">
            <LibraryIcon aria-hidden className="size-5" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-cap text-muted-foreground">{caption}</span>
          <span className="block font-bold text-primary-900">
            {lesson ? lesson.title : 'ทุกบทเรียน'}
          </span>
          <span className="hidden text-small text-primary-800 xl:block">
            {lesson ? lesson.tagline : 'กลับไปหน้ารวม'}
          </span>
        </span>
      </Link>
    </Card>
  );
}

/** One lesson (Hi-fi Lesson · DLesson): heading, the four parts, the lessons around it; on desktop, contents at the side. */
export function LessonArticle({
  title,
  badge,
  content,
  previous,
  next,
  others,
}: LessonArticleProps) {
  const { intro, minutes, look, read, inApp, caution } = content;
  return (
    <div className="mx-auto flex max-w-267 flex-col gap-6">
      <nav aria-label="ตำแหน่ง" className="hidden items-center gap-2 text-small xl:flex">
        <Link href="/learn" className="font-bold text-primary-700 hover:underline">
          เรียนรู้ Indicator
        </Link>
        <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground" />
        <span className="text-muted-foreground">{badge.split(' · ').at(-1)}</span>
      </nav>
      <div className="grid items-start gap-12 xl:grid-cols-[minmax(0,760px)_260px] xl:justify-center">
        <article className="flex min-w-0 flex-col gap-6 xl:gap-8">
          <header className="flex flex-col gap-2">
            <span className="self-start rounded-full bg-primary-100 px-3 py-1 text-cap font-bold text-primary-800">
              {badge}
            </span>
            <h1 className="text-h2 xl:text-h1">{title}</h1>
            <p className="text-primary-800 xl:text-sub xl:font-normal">{intro}</p>
            <p className="flex items-center gap-2 text-cap text-muted-foreground">
              <ClockIcon aria-hidden className="size-3.5" />
              อ่านราว {minutes} นาที
            </p>
          </header>

          <Part index={0}>
            <Card className="flex flex-col gap-4 xl:p-6">
              {look.figure}
              <dl className="grid gap-x-6 gap-y-3 md:grid-cols-2">
                {look.legend.map(({ mark, term, text }) => (
                  <div key={term} className="flex items-start gap-3">
                    <span className="shrink-0">{mark}</span>
                    <div>
                      <dt className="font-bold">{term}</dt>
                      <dd className="text-small text-primary-800">{text}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Card>
          </Part>

          <Part index={1}>
            <Card asChild className="px-4 py-2">
              <ul className="divide-y divide-primary-100">
                {read.map(({ tone, mark, tag, text }) => (
                  <li key={tag} className="flex items-center gap-3 py-3">
                    <span
                      className={cn(
                        'flex w-31 shrink-0 items-center gap-2 rounded-full px-3 py-1 text-small font-bold xl:w-33',
                        TONES[tone],
                      )}
                    >
                      {mark}
                      {tag}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Part>

          <Part index={2}>
            <Card className="flex flex-col gap-3">
              {inApp.chart}
              <ul className="flex flex-col gap-3">
                {inApp.tips.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary-700">
                      <Icon aria-hidden className="size-4.5" />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              {inApp.tryStock && (
                <Link
                  href={`/stocks/${inApp.tryStock}`}
                  className="flex min-h-12 items-center gap-1 self-start text-small font-bold text-primary-700 hover:underline"
                >
                  ลองดูกราฟ {inApp.tryStock}
                  <ChevronRightIcon aria-hidden className="size-4" />
                </Link>
              )}
            </Card>
          </Part>

          <Part index={3}>
            <Card asChild className="border-warning-200 bg-warning-50">
              <ul className="flex flex-col gap-3">
                {caution.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <TriangleAlertIcon
                      aria-hidden
                      className="mt-1 size-4.5 shrink-0 text-warning-700"
                    />
                    {text}
                  </li>
                ))}
              </ul>
            </Card>
          </Part>

          <nav aria-label="บทก่อนหน้าและบทถัดไป" className="flex items-stretch gap-3">
            <NeighbourCard lesson={previous} side="previous" />
            <NeighbourCard lesson={next} side="next" />
          </nav>
          <p className="text-cap text-muted-foreground">เนื้อหาเพื่อการเรียนรู้ ไม่ใช่คำแนะนำการลงทุน</p>
        </article>

        <LessonContents others={others} />
      </div>
    </div>
  );
}

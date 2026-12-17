import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import { GROUP_ICONS } from '@/components/shared/indicatorGroupIcons';
import { Card } from '@/components/ui/Card';
import { FIRST_LESSON, lessonsByGroup } from '@/lib/lessons';

const href = (slug: string) => `/learn/${slug}`;

/** Lesson 0 on its own card, then every lesson under its group (Hi-fi Learn · DLearn). */
export function LessonList() {
  return (
    <div className="flex flex-col gap-6">
      <Card
        asChild
        interactive
        className="flex items-center gap-4 border-primary-100 bg-linear-135 from-primary-50 to-primary-200 text-primary-900 md:max-w-lg"
      >
        <Link href={href(FIRST_LESSON.slug)}>
          <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-primary-800 text-white">
            <Candles />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-cap">{FIRST_LESSON.tagline}</span>
            <span className="block text-body font-bold">{FIRST_LESSON.title}</span>
          </span>
          <ChevronRightIcon aria-hidden className="size-5 shrink-0 text-primary-800" />
        </Link>
      </Card>
      <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        {lessonsByGroup().map(({ id, label, lessons }) => {
          const Icon = GROUP_ICONS[id];
          return (
            <section key={id} aria-labelledby={`learn-${id}`}>
              <h2
                id={`learn-${id}`}
                className="mb-2 flex items-center gap-2 text-small font-bold text-primary-800"
              >
                <Icon aria-hidden className="size-4 text-primary-600" />
                {label}
              </h2>
              <Card padding={null} asChild>
                <ul className="divide-y divide-primary-100 overflow-hidden">
                  {lessons.map((lesson) => (
                    <li key={lesson.slug}>
                      <Link
                        href={href(lesson.slug)}
                        className="flex min-h-16 items-center gap-3 px-4 py-3 hover:bg-primary-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-700"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold">{lesson.title}</span>
                          <span className="block text-small text-muted-foreground">
                            {lesson.tagline}
                          </span>
                        </span>
                        <ChevronRightIcon
                          aria-hidden
                          className="size-5 shrink-0 text-primary-600"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/** Three candles, up, down, up, as on the Hi-fi's lesson 0 card. */
function Candles() {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="size-9">
      {[
        { x: 5, wick: [6, 22], body: [9, 18], up: true },
        { x: 14, wick: [9, 27], body: [13, 23], up: false },
        { x: 23, wick: [3, 19], body: [5, 15], up: true },
      ].map(({ x, wick, body, up }) => (
        <g
          key={x}
          className={up ? 'fill-success-300 stroke-success-300' : 'fill-error-300 stroke-error-300'}
        >
          <line x1={x + 2} x2={x + 2} y1={wick[0]} y2={wick[1]} strokeWidth={1.5} />
          <rect x={x} y={body[0]} width={4} height={body[1] - body[0]} rx={1} stroke="none" />
        </g>
      ))}
    </svg>
  );
}

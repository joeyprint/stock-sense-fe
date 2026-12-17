'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { LESSON_PARTS } from '../lessonContent';

const LINK = 'flex min-h-10 items-center rounded-md px-3 text-small hover:bg-primary-50';

/** Desktop side panel (Hi-fi DLesson): the four parts, the one being read highlighted, then the other lessons. */
export function LessonContents({ others }: { others: { slug: string; title: string }[] }) {
  const [reading, setReading] = useState<string>(LESSON_PARTS[0].id);
  useEffect(() => {
    // A part counts as being read once its heading passes the top third of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (seen) setReading(seen.target.id.replace('part-', ''));
      },
      { rootMargin: '0px 0px -66% 0px' },
    );
    for (const { id } of LESSON_PARTS) {
      const part = document.getElementById(`part-${id}`);
      if (part) observer.observe(part);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <Card asChild className="sticky top-8 hidden flex-col gap-1 xl:flex">
      <nav aria-label="ในบทนี้">
        <p className="mb-1 text-cap font-bold text-muted-foreground">ในบทนี้</p>
        {LESSON_PARTS.map(({ id, title }) => (
          <a
            key={id}
            href={`#part-${id}`}
            aria-current={reading === id ? 'location' : undefined}
            className={cn(
              LINK,
              reading === id ? 'bg-primary-50 font-bold text-primary-900' : 'text-primary-700',
            )}
          >
            {title}
          </a>
        ))}
        <hr className="my-2 border-border" />
        <p className="mb-1 text-cap font-bold text-muted-foreground">บทอื่น</p>
        {others.map(({ slug, title }) => (
          <Link key={slug} href={`/learn/${slug}`} className={cn(LINK, 'text-primary-700')}>
            {title}
          </Link>
        ))}
      </nav>
    </Card>
  );
}

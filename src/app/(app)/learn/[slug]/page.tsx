import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { LessonArticle } from '@/components/features/learn/components/LessonArticle';
import { LESSON_CONTENT } from '@/components/features/learn/content';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';
import { findLesson, LESSON_ORDER, lessonBadge } from '@/lib/lessons';

type LessonPageProps = PageProps<'/learn/[slug]'>;

// Every lesson is known at build time, so each page is built once.
export function generateStaticParams() {
  return LESSON_ORDER.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const lesson = findLesson((await params).slug);
  return { title: lesson ? `${lesson.title} · เรียนรู้ Indicator` : 'เรียนรู้ Indicator' };
}

const link = (index: number) => {
  const lesson = LESSON_ORDER[index];
  return (
    lesson && { slug: lesson.slug, title: lesson.title, tagline: lesson.tagline, number: index }
  );
};

export default function LessonPage({ params }: LessonPageProps) {
  // The URL is read inside Suspense, so every lesson link shares one prefetched shell (as on the stock page).
  return (
    <Suspense
      fallback={
        <Page title="เรียนรู้ Indicator" backHref="/learn">
          {null}
        </Page>
      }
    >
      <LessonFromUrl params={params} />
    </Suspense>
  );
}

async function LessonFromUrl({ params }: Pick<LessonPageProps, 'params'>) {
  const { slug } = await params;
  const lesson = findLesson(slug);
  if (!lesson) notFound();
  const content = LESSON_CONTENT[slug];
  const index = LESSON_ORDER.indexOf(lesson);
  // The header says where we are, as on the Hi-fi; the lesson's own title is the article's h1.
  return (
    <Page title="เรียนรู้ Indicator" backHref="/learn" hideTitle={!!content}>
      {content ? (
        <LessonArticle
          title={lesson.title}
          badge={lessonBadge(slug)}
          content={content}
          previous={index > 0 ? link(index - 1) : undefined}
          next={link(index + 1)}
          others={LESSON_ORDER.filter((other) => other !== lesson)}
        />
      ) : (
        // shortcut: unwritten lessons stay "coming soon" until F9.3–F9.5.
        <EmptyState
          illustration="soon"
          title="เร็วๆ นี้"
          description="บทนี้กำลังเขียนอยู่ กลับมาอ่านได้เร็วๆ นี้"
        />
      )}
    </Page>
  );
}

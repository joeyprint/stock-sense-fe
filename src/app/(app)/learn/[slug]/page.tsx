import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';
import { findLesson, FIRST_LESSON, LESSONS } from '@/lib/lessons';

type LessonPageProps = PageProps<'/learn/[slug]'>;

// Every lesson is known at build time, so each page is built once.
export function generateStaticParams() {
  return [FIRST_LESSON, ...LESSONS].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const lesson = findLesson((await params).slug);
  return { title: lesson ? `${lesson.title} · เรียนรู้ Indicator` : 'เรียนรู้ Indicator' };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const lesson = findLesson((await params).slug);
  if (!lesson) notFound();
  // shortcut: every lesson is "coming soon" until F9.2–F9.5 write them.
  return (
    <Page title={lesson.title} backHref="/learn">
      <EmptyState illustration="soon" title="เร็วๆ นี้" description="บทนี้กำลังเขียนอยู่ กลับมาอ่านได้เร็วๆ นี้" />
    </Page>
  );
}

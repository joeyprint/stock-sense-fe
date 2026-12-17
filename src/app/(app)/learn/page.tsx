import type { Metadata } from 'next';
import { LessonList } from '@/components/features/learn/components/LessonList';
import { Page } from '@/components/layout/Page';

export const metadata: Metadata = { title: 'เรียนรู้ Indicator' };

export default function LearnPage() {
  return (
    <Page title="เรียนรู้ Indicator">
      {/* Close under the title where the page shows it (phones, desktop); tablets show it in the header. */}
      <p className="mb-4 text-small text-muted-foreground max-md:-mt-3 xl:-mt-5 xl:mb-6">
        ฉบับมือใหม่ ไม่มีสูตร อ่านจบใน 2 นาทีต่อตัว
      </p>
      <LessonList />
    </Page>
  );
}

import type { Metadata } from 'next';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'เรียนรู้ Indicator' };

export default function LearnPage() {
  return (
    <Page title="เรียนรู้ Indicator">
      <EmptyState
        illustration="soon"
        title="เร็วๆ นี้"
        description="คำอธิบาย Indicator ฉบับมือใหม่จะอยู่ที่หน้านี้"
      />
    </Page>
  );
}

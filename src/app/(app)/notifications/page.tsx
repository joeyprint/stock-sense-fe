import type { Metadata } from 'next';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'แจ้งเตือน' };

export default function NotificationsPage() {
  return (
    <Page title="แจ้งเตือน" backHref="/">
      <EmptyState illustration="soon" title="เร็วๆ นี้" description="สัญญาณใหม่ของหุ้นที่ติดตามจะอยู่ที่หน้านี้" />
    </Page>
  );
}

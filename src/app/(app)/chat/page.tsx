import type { Metadata } from 'next';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'ผู้ช่วย AI' };

export default function ChatPage() {
  return (
    <Page title="ผู้ช่วย AI" backHref="/">
      <EmptyState illustration="soon" title="เร็วๆ นี้" description="ถาม AI เรื่องหุ้นได้ที่หน้านี้" />
    </Page>
  );
}

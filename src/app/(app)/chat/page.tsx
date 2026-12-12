import type { Metadata } from 'next';
import { ChatHeader } from '@/components/layout/ChatHeader';
import { CloseChatLink } from '@/components/layout/CloseChatLink';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'ผู้ช่วย AI' };

export default function ChatPage() {
  return (
    <Page
      title="ผู้ช่วย AI"
      header={
        <ChatHeader
          heading="h1"
          closeButton={<CloseChatLink />}
          className="sticky top-0 z-10 xl:hidden"
        />
      }
    >
      <EmptyState illustration="soon" title="เร็วๆ นี้" description="ถาม AI เรื่องหุ้นได้ที่หน้านี้" />
    </Page>
  );
}

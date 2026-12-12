import type { Metadata } from 'next';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'ค้นหา' };

export default function SearchPage() {
  return (
    <Page title="ค้นหา">
      <EmptyState illustration="soon" title="เร็วๆ นี้" description="ค้นหาหุ้นและ ETF ได้ที่หน้านี้" />
    </Page>
  );
}

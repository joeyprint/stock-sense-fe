import type { Metadata } from 'next';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'Portfolio ของฉัน' };

export default function PortfolioPage() {
  return (
    <Page title="Portfolio ของฉัน">
      <EmptyState illustration="soon" title="เร็วๆ นี้" description="หุ้นที่ถือและแผน DCA จะอยู่ที่หน้านี้" />
    </Page>
  );
}

import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export const metadata: Metadata = { title: 'รายละเอียดหุ้น' };

type StockPageProps = PageProps<'/stocks/[symbol]'>;

export default function StockPage({ params }: StockPageProps) {
  return (
    <Suspense fallback={<StockScreen title="รายละเอียดหุ้น" />}>
      <StockFromUrl params={params} />
    </Suspense>
  );
}

async function StockFromUrl({ params }: Pick<StockPageProps, 'params'>) {
  const { symbol } = await params;
  return <StockScreen title={decodeURIComponent(symbol).toUpperCase()} />;
}

function StockScreen({ title }: { title: string }) {
  return (
    <Page title={title} backHref="/">
      <EmptyState
        illustration="soon"
        title="เร็วๆ นี้"
        description="ราคา กราฟ และสัญญาณของหุ้นจะอยู่ที่หน้านี้"
      />
    </Page>
  );
}

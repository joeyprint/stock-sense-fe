import type { Metadata } from 'next';
import { Suspense } from 'react';
import { StockDetails } from '@/components/features/stock-details/containers/StockDetails';
import { Page } from '@/components/layout/Page';

export const metadata: Metadata = { title: 'รายละเอียดหุ้น' };

type StockPageProps = PageProps<'/stocks/[symbol]'>;

export default function StockPage({ params }: StockPageProps) {
  return (
    <Suspense
      fallback={
        <Page title="รายละเอียดหุ้น" backHref="/">
          {null}
        </Page>
      }
    >
      <StockFromUrl params={params} />
    </Suspense>
  );
}

async function StockFromUrl({ params }: Pick<StockPageProps, 'params'>) {
  const { symbol } = await params;
  const ticker = decodeURIComponent(symbol).toUpperCase();
  return (
    <Page title={ticker} backHref="/">
      {/* New key per stock: going from one to another starts fresh. */}
      <StockDetails key={ticker} symbol={ticker} />
    </Page>
  );
}

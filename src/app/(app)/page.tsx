import Link from 'next/link';
import { OverviewInsights } from '@/components/features/insights/containers/OverviewInsights';
import { Watchlist } from '@/components/features/watchlist/containers/Watchlist';
import { Page } from '@/components/layout/Page';

export default function OverviewPage() {
  return (
    <Page title="Overview" hideTitle>
      <OverviewInsights />
      <Watchlist />
      {process.env.NODE_ENV !== 'production' && (
        <Link
          href="/components-library"
          className="mt-6 inline-block text-small font-bold text-primary-700 underline underline-offset-4"
        >
          Component library (local เท่านั้น)
        </Link>
      )}
    </Page>
  );
}

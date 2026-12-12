import Link from 'next/link';
import { Page } from '@/components/layout/Page';
import { EmptyState } from '@/components/ui/EmptyState';

export default function OverviewPage() {
  return (
    <Page title="Overview" hideTitle>
      <EmptyState
        illustration="soon"
        title="เร็วๆ นี้"
        description="Watchlist ของคุณจะอยู่ที่หน้านี้"
        action={
          process.env.NODE_ENV !== 'production' && (
            <Link
              href="/components-library"
              className="text-small font-bold text-primary-700 underline underline-offset-4"
            >
              Component library (local เท่านั้น)
            </Link>
          )
        }
      />
    </Page>
  );
}

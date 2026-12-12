import type { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { Lottie } from '@/components/ui/Lottie';
import { Segmented } from '@/components/ui/Segmented';
import { Skeleton } from '@/components/ui/Skeleton';

/** Phone-sized canvas with one label for screen readers, as every loading box needs. */
function Screen({
  title,
  loading,
  children,
}: {
  title: string;
  loading: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <div
        aria-busy
        className="flex max-w-98 flex-col gap-4 rounded-xl border border-border bg-background p-4"
      >
        <span className="sr-only">{loading}</span>
        {children}
      </div>
      <h3 className="mt-2 text-small font-bold">{title}</h3>
    </div>
  );
}

/** Hi-fi S2 and S4: known text stays real, everything from the API is a skeleton, and the chart draws itself. */
export function LoadingScreens() {
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <Screen title="Overview · Watchlist" loading="กำลังโหลด Watchlist">
        <p className="text-sub">Watchlist</p>
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          {['VOO', 'QQQM', 'AAPL', 'MSFT'].map((row) => (
            <div
              key={row}
              className="flex h-16 items-center justify-between border-b border-primary-100 px-4 last:border-b-0"
            >
              <Skeleton lines={2} width={72} />
              <Skeleton variant="rect" width={72} height={24} />
              <Skeleton lines={2} width={64} />
            </div>
          ))}
        </div>
      </Screen>
      <Screen title="Stock Details" loading="กำลังโหลดข้อมูล NVDA">
        <p className="text-sub">NVDA</p>
        <div className="flex flex-col gap-2">
          <Skeleton variant="rect" width={160} height={32} />
          <Skeleton width={128} />
        </div>
        <Segmented
          label="ช่วงเวลากราฟ"
          options={['1H', '1D', '1M', '6M', '1Y', 'YTD']}
          defaultValue="1M"
        />
        <Card>
          <Lottie src="/lottie/chart-loading.json" className="mx-auto h-45 max-w-75" />
          <p className="mt-2 text-center text-cap text-muted-foreground motion-safe:animate-pulse">
            กำลังโหลดกราฟ 1 เดือน…
          </p>
        </Card>
      </Screen>
    </div>
  );
}

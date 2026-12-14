import { TrendingUpIcon } from 'lucide-react';
import Link from 'next/link';

/** Link home: 32px with the name on the top nav, 40px icon alone on the rail. */
export function Logo({ withName }: { withName?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="StockSense หน้าแรก"
      className="tap-target flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
    >
      <span
        className={`grid place-items-center bg-primary-500 text-primary-900 ${
          withName ? 'size-8 rounded-md [&_svg]:size-4.5' : 'size-10 rounded-lg [&_svg]:size-5.5'
        }`}
      >
        <TrendingUpIcon strokeWidth={2.4} aria-hidden />
      </span>
      {withName && <span className="text-sub font-black">StockSense</span>}
    </Link>
  );
}

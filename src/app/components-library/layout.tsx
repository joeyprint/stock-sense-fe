import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  ActiveLibraryNav,
  LibraryNav,
} from '@/components/features/component-library/components/LibraryNav';

export const metadata: Metadata = { title: 'Component library · StockSense' };

// Local-only reference of the design system: every page under here answers 404 in production.
export default function ComponentLibraryLayout({ children }: LayoutProps<'/components-library'>) {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <Suspense fallback={<LibraryNav />}>
        <ActiveLibraryNav />
      </Suspense>
      <main className="mx-auto w-full max-w-[1120px] space-y-16 px-4 py-8 lg:px-12 lg:py-12">
        {children}
      </main>
    </div>
  );
}

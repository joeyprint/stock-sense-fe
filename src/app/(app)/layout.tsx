import type { Viewport } from 'next';
import { AppLayout } from '@/components/layout/AppLayout';

// cover: lets env(safe-area-inset-*) report the notch and home bar.
export const viewport: Viewport = { viewportFit: 'cover' };

export default function Layout({ children }: LayoutProps<'/'>) {
  return <AppLayout>{children}</AppLayout>;
}

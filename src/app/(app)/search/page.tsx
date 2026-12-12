import type { Metadata } from 'next';
import { SearchScreen } from '@/components/features/search/containers/SearchScreen';

export const metadata: Metadata = { title: 'ค้นหา' };

export default function SearchPage() {
  return <SearchScreen />;
}

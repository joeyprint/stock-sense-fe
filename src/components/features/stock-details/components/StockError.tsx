import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

type StockErrorProps = {
  symbol: string;
  /** No stock has this ticker, so trying again cannot help. */
  notFound: boolean;
  onRetry: () => void;
};

/** The stock page when there is no stock to show. */
export function StockError({ symbol, notFound, onRetry }: StockErrorProps) {
  if (notFound) {
    return (
      <EmptyState
        illustration="search"
        title={`ไม่พบหุ้น “${symbol}”`}
        description="อาจพิมพ์สัญลักษณ์ผิด หรือหุ้นหยุดซื้อขายแล้ว"
        action={
          <Button asChild size="lg">
            <Link href="/search">ค้นหาหุ้น</Link>
          </Button>
        }
        className="wrap-anywhere"
      />
    );
  }
  return (
    <EmptyState
      illustration="search"
      title={`โหลดข้อมูล ${symbol} ไม่ได้`}
      description="เช็กอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง"
      action={
        <Button variant="outlined" size="lg" onClick={onRetry}>
          ลองใหม่
        </Button>
      }
    />
  );
}

import { Trash2Icon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';

type InactiveStockSheetProps = {
  symbol: string;
  name: string;
  open: boolean;
  onClose: () => void;
  onRemove: () => void;
};

/** Opened from a stock that stopped trading, in place of its page (Hi-fi S9). */
export function InactiveStockSheet({
  symbol,
  name,
  open,
  onClose,
  onRemove,
}: InactiveStockSheetProps) {
  return (
    <Sheet open={open} title={`${symbol} หยุดซื้อขายแล้ว`} onClose={onClose}>
      <p className="text-cap text-muted-foreground">{name}</p>
      <p className="mt-2">หุ้นตัวนี้ถูกถอดออกจากตลาด จึงไม่มีราคาใหม่ กราฟ หรือสัญญาณ AI ให้ดูแล้ว</p>
      <div className="mt-6 flex flex-col gap-3">
        <Button
          variant="outlined"
          color="error"
          size="lg"
          fullWidth
          icon={<Trash2Icon />}
          onClick={onRemove}
        >
          ลบ {symbol} ออกจาก Watchlist
        </Button>
        <Button variant="outlined" size="lg" fullWidth onClick={onClose}>
          เก็บไว้ก่อน
        </Button>
      </div>
    </Sheet>
  );
}

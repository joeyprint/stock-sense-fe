'use client';

import { InfoIcon, Trash2Icon } from 'lucide-react';
import { useState } from 'react';
import { WatchRow } from '@/components/shared/WatchRow';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { toast } from '@/components/ui/Toast';
import { useDisclosure } from '@/hooks/useDisclosure';

/** Hi-fi S8–S10 with sample data: tap the stopped stock, remove it, undo. */
export function InactiveStockDemo() {
  const [listed, setListed] = useState(true);
  const { isOpen, open, close } = useDisclosure();
  const remove = () => {
    close();
    setListed(false);
    toast('ลบ WBA ออกจาก Watchlist แล้ว', {
      action: { label: 'เลิกทำ', onClick: () => setListed(true) },
    });
  };
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {listed && (
        <p className="flex gap-3 rounded-lg bg-gray-100 px-4 py-3 text-small text-gray-800">
          <InfoIcon className="mt-0.5 size-4.5 shrink-0" aria-hidden />
          มี 1 หุ้นใน Watchlist ที่หยุดซื้อขายแล้ว
        </p>
      )}
      <div className="overflow-hidden rounded-xl border border-primary-100 bg-white">
        <WatchRow
          ticker="AAPL"
          name="Apple"
          price={231.8}
          change={0.42}
          spark={[3, 7, 5, 10, 8, 12, 10, 15, 13, 17]}
          onOpen={() => toast('เปิดหน้า Stock Details ของ AAPL')}
        />
        {listed && (
          <WatchRow
            ticker="WBA"
            name="Walgreens"
            price={null}
            change={null}
            status="inactive"
            onOpen={open}
            onRemove={remove}
          />
        )}
      </div>
      {!listed && (
        <Button variant="text" onClick={() => setListed(true)}>
          เริ่มตัวอย่างใหม่
        </Button>
      )}
      <Sheet open={isOpen} title="WBA หยุดซื้อขายแล้ว" onClose={close}>
        <p>หุ้นตัวนี้ถูกถอดออกจากตลาด จึงไม่มีราคาใหม่ กราฟ หรือสัญญาณ AI ให้ดูแล้ว</p>
        <div className="mt-6 flex flex-col gap-3">
          <Button
            variant="outlined"
            color="error"
            size="lg"
            fullWidth
            icon={<Trash2Icon />}
            onClick={remove}
          >
            ลบ WBA ออกจาก Watchlist
          </Button>
          <Button variant="outlined" size="lg" fullWidth onClick={close}>
            เก็บไว้ก่อน
          </Button>
        </div>
      </Sheet>
    </div>
  );
}

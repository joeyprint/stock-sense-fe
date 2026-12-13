'use client';

import { useState } from 'react';
import { InactiveNotice } from '@/components/features/watchlist/components/InactiveNotice';
import { InactiveStockSheet } from '@/components/features/watchlist/components/InactiveStockSheet';
import { WatchRow } from '@/components/shared/WatchRow';
import { Button } from '@/components/ui/Button';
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
      <InactiveNotice count={listed ? 1 : 0} />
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
      <InactiveStockSheet
        symbol="WBA"
        name="Walgreens"
        open={isOpen}
        onClose={close}
        onRemove={remove}
      />
    </div>
  );
}

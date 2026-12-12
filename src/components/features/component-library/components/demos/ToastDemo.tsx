'use client';

import { CheckIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { toast } from '@/components/ui/Toast';

/** Buttons that fire real toasts through the Toaster in the root layout. */
export function ToastDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="outlined" size="sm" onClick={() => toast('บันทึกการซื้อ VOO แล้ว')}>
        ข้อความอย่างเดียว
      </Button>
      <Button
        variant="outlined"
        size="sm"
        onClick={() =>
          toast('ลบ WBA ออกแล้ว', {
            action: { label: 'เลิกทำ', onClick: () => toast('นำ WBA กลับมาแล้ว') },
          })
        }
      >
        มีปุ่มเลิกทำ
      </Button>
      <Button
        variant="outlined"
        size="sm"
        onClick={() => toast('เพิ่ม NVDA เข้า Watchlist', { icon: <CheckIcon aria-hidden /> })}
      >
        มีไอคอน
      </Button>
    </div>
  );
}

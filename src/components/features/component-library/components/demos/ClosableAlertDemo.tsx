'use client';

import { useState } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';

/** Alert with onClose needs a client parent (functions can't cross from a server page). */
export function ClosableAlertDemo() {
  const [open, setOpen] = useState(true);
  if (!open) {
    return (
      <Button variant="outlined" size="sm" onClick={() => setOpen(true)}>
        แสดงอีกครั้ง
      </Button>
    );
  }
  return <Alert title="ข้อมูลล่าช้า 15 นาที" onClose={() => setOpen(false)} className="w-full" />;
}

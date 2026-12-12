'use client';

import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { useDisclosure } from '@/hooks/useDisclosure';

/** Alert with onClose needs a client parent (functions can't cross from a server page). */
export function ClosableAlertDemo() {
  const { isOpen, open, close } = useDisclosure(true);
  if (!isOpen) {
    return (
      <Button variant="outlined" size="sm" onClick={open}>
        แสดงอีกครั้ง
      </Button>
    );
  }
  return <Alert title="ข้อมูลล่าช้า 15 นาที" onClose={close} className="w-full" />;
}

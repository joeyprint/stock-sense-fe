'use client';

import { BellIcon } from 'lucide-react';
import Link from 'next/link';
import { Popover } from 'radix-ui';
import { Button } from '@/components/ui/Button';
import { DROPDOWN_PANEL } from '@/components/ui/dropdownStyles';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { useCloseOnBack } from '@/hooks/useCloseOnBack';
import { useDisclosure } from '@/hooks/useDisclosure';
import { cn } from '@/lib/utils';

/** Desktop bell: opens the latest notifications; the full list is the /notifications page. */
export function NotificationsPopover() {
  // Controlled: Next's Link cancels the click event, so Popover.Close around it would not close.
  const { isOpen, close, onOpenChange } = useDisclosure();
  useCloseOnBack(isOpen, close);
  return (
    <Popover.Root open={isOpen} onOpenChange={onOpenChange}>
      <Popover.Trigger asChild>
        <IconButton icon={<BellIcon />} label="แจ้งเตือน" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={4}
          collisionPadding={16}
          aria-labelledby="notifications-title"
          className={cn(DROPDOWN_PANEL, 'z-30 w-90 max-w-[calc(100vw-2rem)] p-4 outline-none')}
        >
          <h2 id="notifications-title" className="text-sub">
            แจ้งเตือน
          </h2>
          <EmptyState
            illustration="soon"
            headingLevel={3}
            title="เร็วๆ นี้"
            description="สัญญาณใหม่ของหุ้นที่ติดตามจะอยู่ที่นี่"
          />
          <Button asChild variant="text" size="lg" fullWidth>
            <Link href="/notifications" onClick={close}>
              ดูทั้งหมด
            </Link>
          </Button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

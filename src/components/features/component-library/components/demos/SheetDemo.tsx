'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { TextField } from '@/components/ui/TextField';

type SheetDemoProps = {
  label: string;
  variant?: 'auto' | 'sheet' | 'modal';
  dismissible?: boolean;
};

/** Button that opens a real sheet with a short form. Saving does nothing here. */
export function SheetDemo({ label, variant, dismissible }: SheetDemoProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        {label}
      </Button>
      <Sheet
        open={open}
        title="บันทึกการซื้อขาย"
        onClose={close}
        variant={variant}
        dismissible={dismissible}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <TextField label="ราคาต่อหุ้น" suffix="USD" inputMode="decimal" />
          <TextField label="จำนวนหุ้น" suffix="หุ้น" inputMode="decimal" />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="text" size="lg" onClick={close}>
              ยกเลิก
            </Button>
            <Button type="submit" size="lg">
              บันทึก
            </Button>
          </div>
        </form>
      </Sheet>
    </>
  );
}

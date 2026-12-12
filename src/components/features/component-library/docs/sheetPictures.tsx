import { XIcon } from 'lucide-react';

// Small pictures from the Hi-fi board: a real sheet covers the whole page, so tiles can't show one.
const FIELD = 'rounded-md border border-border';

export const sheetPicture = (
  <div className="relative h-32 w-56 overflow-hidden rounded-lg bg-gray-900/40" aria-hidden>
    <div className="absolute inset-x-0 bottom-0 rounded-t-xl bg-white px-3 pt-2 pb-4">
      <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-gray-300" />
      <div className="flex items-center justify-between text-small font-bold">
        ค้นหาหุ้นหรือ ETF <XIcon className="size-4" />
      </div>
      <div className={`mt-2 h-6 ${FIELD}`} />
    </div>
  </div>
);

export const modalPicture = (
  <div className="flex w-60 flex-col gap-2 rounded-xl bg-white p-3 shadow-sheet" aria-hidden>
    <div className="flex items-center justify-between text-small font-bold">
      บันทึกการซื้อขาย <XIcon className="size-4" />
    </div>
    <div className={`h-6 ${FIELD}`} />
    <div className="flex items-center justify-end gap-3 text-cap font-bold">
      <span className="text-primary-700">ยกเลิก</span>
      <span className="rounded-md bg-primary-500 px-3 py-0.5">บันทึก</span>
    </div>
  </div>
);

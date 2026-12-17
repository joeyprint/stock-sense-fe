/**
 * Column names above WatchRows wide enough to line up as a table. Widths match WatchRow.
 * Hidden from screen readers: every row already says what its numbers are.
 */
export function WatchColumns({ withSignal = false }: { withSignal?: boolean }) {
  return (
    <div aria-hidden className="@container">
      <div className="hidden gap-3 border-b border-border px-4 py-2 text-cap font-bold text-muted-foreground @lg:flex">
        <span className="flex-1">หุ้น</span>
        <span className="flex-1">กราฟ 1 เดือน</span>
        <span className="flex w-1/2 text-right">
          <span className="flex-1">ราคา</span>
          <span className="flex-1">วันนี้</span>
        </span>
        {withSignal && <span className="w-19 shrink-0 text-right">สัญญาณ</span>}
      </div>
    </div>
  );
}

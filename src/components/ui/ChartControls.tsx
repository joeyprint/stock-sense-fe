import { Maximize2Icon, MinusIcon, PlusIcon, RotateCcwIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconButton } from './IconButton';

type ChartControlsProps = {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  /** Adds a full-screen button on phones and tablets. */
  onExpand?: () => void;
  /** Text at the end of the row. Defaults to how to zoom with this device. */
  hint?: ReactNode;
};

// J8 hints. The pointer, not the width, says whether there is a mouse.
const GESTURE_HINT = (
  <>
    <span className="pointer-coarse:hidden">
      ลากเพื่อเลื่อน · คลิกกราฟแล้วหมุนล้อ หรือถ่างนิ้วบน trackpad เพื่อซูม · ดับเบิลคลิกกลับมุมมองเดิม
    </span>
    <span className="pointer-fine:hidden">
      ถ่างสองนิ้วเพื่อซูม<span className="max-md:hidden"> · ลากเพื่อเลื่อน</span>
    </span>
  </>
);

/** Zoom buttons under a chart, for anyone who cannot pinch or use a wheel. A column on short screens. */
export function ChartControls({
  onZoomIn,
  onZoomOut,
  onReset,
  onExpand,
  hint = GESTURE_HINT,
}: ChartControlsProps) {
  return (
    <div className="flex shrink-0 items-center gap-2 short:flex-col">
      {/* On the left: the floating "ถาม AI" button covers the right. */}
      <div role="group" aria-label="ซูมกราฟ" className="flex short:flex-col">
        <IconButton icon={<MinusIcon />} label="ซูมออก" onClick={onZoomOut} />
        <IconButton icon={<PlusIcon />} label="ซูมเข้า" onClick={onZoomIn} />
        <IconButton icon={<RotateCcwIcon />} label="รีเซ็ตมุมมอง" onClick={onReset} />
        {onExpand && (
          <IconButton
            icon={<Maximize2Icon />}
            label="ดูกราฟเต็มจอ"
            onClick={onExpand}
            className="lg:hidden"
          />
        )}
      </div>
      {hint && (
        <p className="ml-auto pr-1 text-right text-cap text-muted-foreground short:hidden">
          {hint}
        </p>
      )}
    </div>
  );
}

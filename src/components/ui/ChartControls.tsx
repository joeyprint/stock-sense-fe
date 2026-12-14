import { MaximizeIcon, MinusIcon, PlusIcon, RotateCcwIcon } from 'lucide-react';
import { IconButton } from './IconButton';

type ChartControlsProps = {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  /** Adds a full-screen button on phones and tablets. */
  onExpand?: () => void;
};

/** Zoom buttons under a chart, for anyone who cannot pinch or use a wheel. */
export function ChartControls({ onZoomIn, onZoomOut, onReset, onExpand }: ChartControlsProps) {
  return (
    // On the left: the floating "ถาม AI" button covers the right.
    <div role="group" aria-label="ซูมกราฟ" className="flex shrink-0 short:flex-col">
      <IconButton icon={<MinusIcon />} label="ซูมออก" onClick={onZoomOut} />
      <IconButton icon={<PlusIcon />} label="ซูมเข้า" onClick={onZoomIn} />
      <IconButton icon={<RotateCcwIcon />} label="รีเซ็ตมุมมอง" onClick={onReset} />
      {onExpand && (
        <IconButton
          icon={<MaximizeIcon />}
          label="ดูกราฟเต็มจอ"
          onClick={onExpand}
          className="lg:hidden"
        />
      )}
    </div>
  );
}

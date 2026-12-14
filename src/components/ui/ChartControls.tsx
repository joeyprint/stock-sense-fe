import { MinusIcon, PlusIcon, RotateCcwIcon } from 'lucide-react';
import { IconButton } from './IconButton';

type ChartControlsProps = { onZoomIn: () => void; onZoomOut: () => void; onReset: () => void };

/** Zoom buttons under a chart, for anyone who cannot pinch or use a wheel. */
export function ChartControls({ onZoomIn, onZoomOut, onReset }: ChartControlsProps) {
  return (
    // On the left: the floating "ถาม AI" button covers the right.
    <div role="group" aria-label="ซูมกราฟ" className="flex shrink-0">
      <IconButton icon={<MinusIcon />} label="ซูมออก" onClick={onZoomOut} />
      <IconButton icon={<PlusIcon />} label="ซูมเข้า" onClick={onZoomIn} />
      <IconButton icon={<RotateCcwIcon />} label="รีเซ็ตมุมมอง" onClick={onReset} />
    </div>
  );
}

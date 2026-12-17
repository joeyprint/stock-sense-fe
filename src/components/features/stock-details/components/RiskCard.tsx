import { ShieldAlertIcon } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import type { Signal } from '@/lib/signals';
import { FactsCard } from './FactsCard';

/** Stop-loss and ATR from the signal (Hi-fi: the portfolio rows wait for the portfolio page). */
export function RiskCard({ risk }: { risk: Signal['risk'] }) {
  return (
    <FactsCard
      title="ความเสี่ยง"
      icon={<ShieldAlertIcon aria-hidden />}
      facts={[
        { label: 'Stop-loss แนะนำ (2×ATR)', value: formatPrice(risk.stopLoss) },
        { label: 'ความผันผวนต่อวัน (ATR)', value: formatPrice(risk.atr) },
      ]}
    />
  );
}

import type { AutocompleteOption } from '@/components/ui/AutocompletePanel';

// Sample options for the library: any list works (StockAutocomplete in components/shared uses stocks).
export const SAMPLE_INDICATORS: AutocompleteOption[] = [
  { value: 'rsi', label: 'RSI', description: 'Relative Strength Index' },
  { value: 'roc', label: 'ROC', description: 'Rate of Change' },
  { value: 'rvol', label: 'RVOL', description: 'Relative Volume' },
  { value: 'macd', label: 'MACD', description: 'Moving Average Convergence Divergence' },
  { value: 'ema', label: 'EMA', description: 'Exponential Moving Average' },
  { value: 'sma', label: 'SMA', description: 'Simple Moving Average' },
  { value: 'bb', label: 'Bollinger Bands', description: 'กรอบความผันผวน' },
  { value: 'vwap', label: 'VWAP', description: 'Volume Weighted Average Price' },
];

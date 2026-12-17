import type { LessonContent } from '../lessonContent';
import { adx } from './adx';
import { atr } from './atr';
import { bollinger } from './bollinger';
import { candlestick } from './candlestick';
import { ema } from './ema';
import { macd } from './macd';
import { rsi } from './rsi';
import { supertrend } from './supertrend';

/** Written lessons by slug; the others still show "เร็วๆ นี้". */
export const LESSON_CONTENT: Partial<Record<string, LessonContent>> = {
  candlestick,
  ema,
  supertrend,
  adx,
  rsi,
  macd,
  bollinger,
  atr,
};

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

/** Colour of a tag in "อ่านยังไง": the Signal chip's kinds, plus plain. */
export type ReadTone = 'up' | 'hold' | 'dn' | 'plain';

// The Signal chip's colours (Hi-fi .sig up / hold / dn / chip).
export const TONE_CLASSES: Record<ReadTone, string> = {
  up: 'bg-up-bg text-up',
  hold: 'bg-warning-50 text-warning-800',
  dn: 'bg-dn-bg text-dn',
  plain: 'bg-primary-100 text-primary-800',
};

/** One lesson's text, in the four parts of Hi-fi Lesson · DLesson. Strings only, so Joey can check the words in one place. */
export type LessonContent = {
  /** One or two sentences under the title. */
  intro: string;
  minutes: number;
  /** 1 ดูยังไง: a picture and what each part of it means. */
  look: { figure: ReactNode; legend: { mark: ReactNode; term: string; text: string }[] };
  /** 2 อ่านยังไง: a tag and what it means. */
  read: { tone: ReadTone; mark?: ReactNode; tag: string; text: string }[];
  /** 3 ในแอปนี้: where to find it on our chart; `chart` shows it live, `tryStock` links to a stock to try it on. */
  inApp: { chart?: ReactNode; tips: { icon: LucideIcon; text: string }[]; tryStock?: string };
  /** 4 ระวัง: limits and common mistakes. */
  caution: string[];
};

/** The four parts, for their headings, anchors and the desktop contents. */
export const LESSON_PARTS = [
  { id: 'look', title: 'ดูยังไง' },
  { id: 'read', title: 'อ่านยังไง' },
  { id: 'in-app', title: 'ในแอปนี้' },
  { id: 'caution', title: 'ระวัง' },
] as const;

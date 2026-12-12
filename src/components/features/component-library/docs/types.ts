import type { ReactNode } from 'react';

/** One preview box with a caption under it (Variants, States, Usage). */
export type DocTile = { title: string; caption?: string; preview: ReactNode };

/**
 * Content of one component page, in the order of the Hi-fi "Docs · …" boards.
 * Names in related/prev/next are catalog names; built ones become links.
 */
export type ComponentDocData = {
  name: string;
  summary: string;
  hero: ReactNode;
  anatomy: { preview: ReactNode; parts: { title: string; detail: string }[] };
  variants: DocTile[];
  /** Leave out when the Hi-fi board has no States section: the section and its tab are hidden. */
  states?: DocTile[];
  spec: { property: string; value: string; classes: string }[];
  usage: { good: boolean; text: string; preview: ReactNode }[];
  a11y: ReactNode[];
  props: { name: string; type: string; defaultValue: string; description: string }[];
  code: string;
  related: string[];
  prev?: string;
  next?: string;
};

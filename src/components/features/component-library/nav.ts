import { CATALOG } from './catalog';
import { LIBRARY_ROOT } from './catalogItem';

// Sidebar of the local /components-library, grouped like the Hi-fi Docs boards.
/** No href = designed in the Hi-fi but not built yet. heading = small sub-group label. */
export type NavItem = { label: string; href?: string; heading?: boolean };

export const NAV: { group: string; items: NavItem[] }[] = [
  { group: 'ภาพรวม', items: [{ label: 'Overview', href: LIBRARY_ROOT }] },
  {
    group: 'Foundations',
    items: [
      { label: 'Color', href: `${LIBRARY_ROOT}/color` },
      { label: 'Typography & Spacing', href: `${LIBRARY_ROOT}/typography` },
      { label: 'App Layout', href: `${LIBRARY_ROOT}/app-layout` },
    ],
  },
  {
    group: 'Components',
    items: CATALOG.flatMap(({ group, items }) => [
      { label: group, heading: true },
      ...items.map(({ name, href }) => ({ label: name, href })),
    ]),
  },
  {
    group: 'Patterns',
    items: [
      { label: 'Form (react-hook-form)', href: `${LIBRARY_ROOT}/form` },
      { label: 'Empty & Loading', href: `${LIBRARY_ROOT}/empty-loading` },
      { label: 'หุ้น Inactive', href: `${LIBRARY_ROOT}/inactive` },
      { label: 'Responsive', href: `${LIBRARY_ROOT}/responsive` },
    ],
  },
  {
    group: 'Artboards',
    items: [
      { label: 'Buttons', href: `${LIBRARY_ROOT}/buttons` },
      { label: 'Inputs & Selection', href: `${LIBRARY_ROOT}/inputs` },
      { label: 'Feedback & Data', href: `${LIBRARY_ROOT}/feedback` },
      { label: 'Navigation & Surfaces', href: `${LIBRARY_ROOT}/navigation` },
    ],
  },
];

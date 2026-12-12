import { CONTROLS } from './catalogControls';
import { DISPLAY } from './catalogDisplay';

/** The 20 components of the Hi-fi overview, in its order. */
export const CATALOG = [...CONTROLS, ...DISPLAY];

const ALL_COMPONENTS = CATALOG.flatMap(({ group, items }) =>
  items.map((item) => ({ ...item, group })),
);

/** Look a component up by its Hi-fi name (for breadcrumbs, related links, prev/next). */
export const findComponent = (name: string) =>
  ALL_COMPONENTS.find((component) => component.name === name);

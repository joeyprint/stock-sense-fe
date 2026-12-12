export const LIBRARY_ROOT = '/components-library';

// href = built and shown on its page; none = planned.
export type CatalogItem = { name: string; description: string; meta: string; href?: string };
export type CatalogGroup = { group: string; note: string; items: CatalogItem[] };

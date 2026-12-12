import { createCn } from 'cn/config';

// Teach cn our custom type scale and shadows. Without this, `text-h1` reads as a text colour
// and cn("text-primary-900", "text-h1") would drop the colour.
export const cn = createCn({
  extend: {
    classGroups: {
      'font-size': [{ text: ['h1', 'h2', 'h3', 'sub', 'body', 'small', 'cap'] }],
      shadow: [{ shadow: ['card', 'raised', 'float', 'fab', 'dropdown', 'toast', 'sheet'] }],
    },
  },
});

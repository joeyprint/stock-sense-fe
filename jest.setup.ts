import '@testing-library/jest-dom';

// jsdom has no ResizeObserver; Radix uses it to size the hidden input of controls inside a <form>.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// jsdom lacks these pointer/scroll APIs; Radix Select calls them when opening. (No DOM in node tests.)
if (typeof Element !== 'undefined') {
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.releasePointerCapture ??= () => {};
  Element.prototype.scrollIntoView ??= () => {};
}

// Lottie draws with canvas and SVG APIs jsdom does not have.
jest.mock('lottie-web/build/player/lottie_light', () => ({
  __esModule: true,
  default: { loadAnimation: jest.fn(() => ({ destroy: jest.fn() })) },
}));
if (typeof window !== 'undefined') {
  window.matchMedia ??= (query) => ({ matches: false, media: query }) as MediaQueryList;
}

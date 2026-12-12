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

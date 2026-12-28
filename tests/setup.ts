// Global test setup — runs before every test file.
// jsdom provides the DOM environment via vite.config.ts.

// Polyfill requestAnimationFrame in jsdom
global.requestAnimationFrame = (cb: (time: number) => void): number => {
  setTimeout(() => cb(0), 0);
  return 0;
};

global.cancelAnimationFrame = (_id: number): void => {
  // no-op in tests
};

'use client';

// Lenis removed — native browser scroll is smoother on laptop touchpads.
// These stubs keep the rest of the codebase from breaking.

export function initLenis() {
  return { on: () => {}, raf: () => {}, destroy: () => {} };
}

export function destroyLenis() {}

export function getLenis() {
  return null;
}

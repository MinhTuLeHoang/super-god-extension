/**
 * Closes the current extension UI surface, whether running as a standalone
 * popup/window or embedded inside the injected spotlight overlay iframe.
 */
export function closeShellSurface(): void {
  if (typeof window !== 'undefined' && window.parent !== window) {
    window.parent.postMessage({ type: 'SUPER_GOD_CLOSE' }, '*');
    return;
  }
  window.close();
}

import { onCleanup, onMount } from 'solid-js';

/**
 * Registers a window keydown listener that invokes `onEscape` on Escape key.
 */
export function useEscapeKey(onEscape: () => void): void {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onEscape();
    }
  };

  onMount(() => window.addEventListener('keydown', handleKeyDown));
  onCleanup(() => window.removeEventListener('keydown', handleKeyDown));
}

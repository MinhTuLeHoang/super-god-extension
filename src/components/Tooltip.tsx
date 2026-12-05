import { Show, type JSX } from 'solid-js';

export interface TooltipPosition {
  x: number;
  arrowX: number;
  align: 'left' | 'center' | 'right';
}

/**
 * Computes clamped horizontal tooltip coordinates and arrow offset relative to `container`.
 */
export function computeTooltipPosition(container: HTMLElement, target: HTMLElement): TooltipPosition {
  const box = container.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const centerX = rect.left - box.left + rect.width / 2;
  const align =
    centerX < box.width * 0.35 ? 'left' : centerX > box.width * 0.65 ? 'right' : 'center';
  const x =
    align === 'left'
      ? Math.max(0, rect.left - box.left)
      : align === 'right'
        ? Math.min(box.width, rect.right - box.left)
        : centerX;

  return {
    x,
    arrowX: Math.min(Math.max(centerX, 8), box.width - 8),
    align,
  };
}

interface TooltipProps {
  visible: boolean;
  position: TooltipPosition;
  children: JSX.Element;
}

/**
 * Instant-show floating tooltip with downward caret arrow.
 */
export function Tooltip(props: TooltipProps) {
  return (
    <Show when={props.visible}>
      <div
        class={`pointer-events-none absolute bottom-full z-20 mb-2 flex w-max max-w-[260px] items-center gap-1.5 rounded-md border border-white/15 bg-[#0b0f19] px-2.5 py-1.5 text-[11px] leading-snug whitespace-normal text-slate-100 shadow-xl ${
          props.position.align === 'center'
            ? '-translate-x-1/2'
            : props.position.align === 'right'
              ? '-translate-x-full'
              : ''
        }`}
        style={{ left: `${props.position.x}px` }}
      >
        {props.children}
      </div>
      <div
        class="pointer-events-none absolute bottom-full z-20 mb-1 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-white/15 bg-[#0b0f19]"
        style={{ left: `${props.position.arrowX}px` }}
      />
    </Show>
  );
}

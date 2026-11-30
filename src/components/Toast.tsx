import { Show } from 'solid-js';

export type ToastType = 'info' | 'success' | 'error';

interface ToastProps {
  toast: { message: string; type?: ToastType } | null;
  class?: string;
}

/**
 * Lightweight floating notification banner.
 */
export function Toast(props: ToastProps) {
  return (
    <Show when={props.toast}>
      {(t) => (
        <div
          class={`pointer-events-none right-3 left-3 rounded-lg border px-3 py-2 text-xs shadow-lg ${
            props.class ?? 'absolute bottom-9'
          } ${
            t().type === 'error'
              ? 'border-rose-500/40 bg-rose-950/90 text-rose-200'
              : t().type === 'success'
                ? 'border-emerald-500/40 bg-emerald-950/90 text-emerald-200'
                : 'border-[#00f3ff]/40 bg-[#111827]/95 text-slate-100'
          }`}
        >
          {t().message}
        </div>
      )}
    </Show>
  );
}

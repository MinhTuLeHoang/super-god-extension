interface EmptyStateProps {
  message: string;
  class?: string;
}

/**
 * Dashed placeholder box shown when a list or section has no items.
 */
export function EmptyState(props: EmptyStateProps) {
  return (
    <div
      class={`rounded-md border border-dashed border-white/10 text-center text-slate-500 ${props.class ?? 'p-3 text-[11px]'}`}
    >
      {props.message}
    </div>
  );
}

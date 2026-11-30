import { createSignal, onCleanup } from 'solid-js';

interface ConfirmButtonProps {
  label: string;
  confirmLabel?: string;
  requireConfirm?: boolean;
  variant?: 'ghost' | 'danger';
  class?: string;
  onConfirm: () => void;
}

/**
 * Two-step confirmation button that resets automatically if not confirmed within 3s.
 */
export function ConfirmButton(props: ConfirmButtonProps) {
  const [armed, setArmed] = createSignal(false);
  let timer: number | undefined;

  const disarm = () => {
    setArmed(false);
    if (timer) window.clearTimeout(timer);
  };

  onCleanup(disarm);

  const handleClick = () => {
    const needsConfirm = props.requireConfirm ?? true;
    if (needsConfirm && !armed()) {
      setArmed(true);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setArmed(false), 3000);
      return;
    }
    disarm();
    props.onConfirm();
  };

  const styleClass = () => {
    if (props.variant === 'danger') {
      return armed()
        ? 'border border-rose-500/60 bg-rose-500/20 font-medium text-rose-200'
        : 'border border-rose-500/30 bg-rose-500/10 font-medium text-rose-300 hover:bg-rose-500/20';
    }
    return armed()
      ? 'bg-rose-500/20 font-medium text-rose-300'
      : 'text-slate-400 hover:bg-rose-500/10 hover:text-rose-400';
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      class={`cursor-pointer rounded ${styleClass()} ${props.class ?? 'px-2 py-0.5 text-[10px]'}`}
    >
      {armed() ? (props.confirmLabel ?? 'Confirm?') : props.label}
    </button>
  );
}

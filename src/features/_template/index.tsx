import { onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';

export default function TemplateFeature(props: FeatureViewProps) {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      props.onBack();
    }
  };

  onMount(() => {
    window.addEventListener('keydown', onKeyDown);
  });

  onCleanup(() => {
    window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div class="p-4 text-xs text-slate-200">
      <p class="m-0 font-semibold">Template Feature</p>
      <p class="mt-1 text-slate-400">Build your isolated feature UI here.</p>
    </div>
  );
}

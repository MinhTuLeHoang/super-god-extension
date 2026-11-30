import type { FeatureViewProps } from '@/registry/types';
import { useEscapeKey } from '@/platform/useEscapeKey';

export default function TemplateFeature(props: FeatureViewProps) {
  useEscapeKey(() => props.onBack());

  return (
    <div class="p-4 text-xs text-slate-200">
      <p class="m-0 font-semibold">Template Feature</p>
      <p class="mt-1 text-slate-400">Build your isolated feature UI here.</p>
    </div>
  );
}

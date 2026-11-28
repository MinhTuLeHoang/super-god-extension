import type { FeatureManifest } from '@/registry/types';

export const templateManifest: FeatureManifest = {
  id: 'template-feature',
  title: 'Template Feature',
  subtitle: 'Replace with concise description',
  category: 'tool',
  keywords: ['template'],
  icon: 'tool',
  color: '#a855f7',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

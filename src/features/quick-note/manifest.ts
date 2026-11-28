import type { FeatureManifest } from '@/registry/types';

export const quickNoteManifest: FeatureManifest = {
  id: 'quick-note',
  title: 'Quick Note',
  subtitle: 'Capture ideas fast with local-first storage',
  category: 'note',
  keywords: ['note', 'write', 'capture', 'idea', 'memo'],
  icon: 'note',
  color: '#00f3ff',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

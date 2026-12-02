import type { FeatureManifest } from '@/registry/types';

export const searchScreenManifest: FeatureManifest = {
  id: 'search-screen',
  title: 'Search Screen',
  subtitle: 'Multi-term on-page search with case sensitivity and custom highlights',
  category: 'action',
  keywords: ['search', 'find', 'ctrl f', 'cmd f', 'multi', 'case sensitive', 'highlight', 'tim kiem'],
  icon: 'search',
  color: '#00f3ff',
  mode: 'instant-action',
  actionId: 'search-screen',
};

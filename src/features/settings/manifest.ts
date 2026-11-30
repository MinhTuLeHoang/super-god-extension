import type { FeatureManifest } from '@/registry/types';

export const settingsManifest: FeatureManifest = {
  id: 'settings',
  title: 'Settings',
  subtitle: 'Configure extension preferences and manage local storage',
  category: 'system',
  keywords: ['settings', 'config', 'preferences', 'storage', 'clear', 'cai dat', 'cau hinh', 'bo nho', 'xoa'],
  icon: 'settings',
  color: '#a855f7',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

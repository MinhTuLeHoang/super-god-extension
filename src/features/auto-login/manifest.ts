import type { FeatureManifest } from '@/registry/types';

export const autoLoginManifest: FeatureManifest = {
  id: 'auto-login',
  title: 'Auto Login',
  subtitle: 'Auto-click SSO login & @vng account',
  category: 'tool',
  keywords: ['login', 'sso', 'microsoft', 'vng', 'zalopay'],
  icon: 'bolt',
  color: '#06b6d4',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

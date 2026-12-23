import type { FeatureManifest } from '@/registry/types';

export const debugLogsManifest: FeatureManifest = {
  id: 'debug-logs',
  title: 'Debug Logs',
  subtitle: 'Inspect persisted runtime & performance logs grouped by tag',
  category: 'system',
  keywords: ['debug', 'log', 'logs', 'perf', 'timing', 'trace', 'diagnostic', 'nhat ky', 'do'],
  icon: 'bug',
  color: '#f59e0b',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

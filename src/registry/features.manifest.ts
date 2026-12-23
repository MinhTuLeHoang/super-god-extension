import type { FeatureManifest } from './types';
import { sortTabsManifest } from '@/features/sort-tabs/manifest';
import { quickNoteManifest } from '@/features/quick-note/manifest';
import { settingsManifest } from '@/features/settings/manifest';
import { autoClickManifest } from '@/features/auto-click/manifest';
import { searchScreenManifest } from '@/features/search-screen/manifest';
import { qrGeneratorManifest } from '@/features/qr-generator/manifest';
import { ocrManifest } from '@/features/ocr/manifest';
import { autoLoginManifest } from '@/features/auto-login/manifest';
import { debugLogsManifest } from '@/features/debug-logs/manifest';

/**
 * O(1) Cold Start Registry:
 * ONLY aggregate feature manifests (JSON metadata + dynamic import() loaders).
 * NEVER statically import feature implementations or heavy libraries.
 */
export const featureRegistry: FeatureManifest[] = [
  sortTabsManifest,
  quickNoteManifest,
  autoClickManifest,
  searchScreenManifest,
  qrGeneratorManifest,
  ocrManifest,
  autoLoginManifest,
  debugLogsManifest,
  settingsManifest,
];

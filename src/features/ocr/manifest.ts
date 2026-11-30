import type { FeatureManifest } from '@/registry/types';

export const ocrManifest: FeatureManifest = {
  id: 'ocr',
  title: 'OCR Scanner',
  subtitle: 'Extract text from pasted, uploaded, or screen-captured images',
  category: 'tool',
  keywords: ['ocr', 'scan', 'text', 'image', 'capture', 'screen', 'doc chu', 'quet'],
  icon: 'ocr',
  color: '#f472b6',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

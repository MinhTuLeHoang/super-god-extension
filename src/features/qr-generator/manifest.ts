import type { FeatureManifest } from '@/registry/types';

export const qrGeneratorManifest: FeatureManifest = {
  id: 'qr-generator',
  title: 'QR Generator',
  subtitle: 'Auto-generate QR codes offline in a Web Worker',
  category: 'tool',
  keywords: ['qr', 'qrcode', 'barcode', 'link', 'url', 'ma qr', 'tao qr'],
  icon: 'qr',
  color: '#38bdf8',
  mode: 'popup-view',
  loadView: () => import('./index'),
};

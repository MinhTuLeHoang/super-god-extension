import type { JSX } from 'solid-js';

export type FeatureMode = 'instant-action' | 'popup-view' | 'side-panel' | 'full-tab';

export type FeatureCategory = 'action' | 'note' | 'tab' | 'tool' | 'system';

export interface FeatureViewProps {
  onBack: () => void;
  onNotify: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export type FeatureComponent = (props: FeatureViewProps) => JSX.Element;

export interface FeatureManifest {
  id: string;
  title: string;
  subtitle: string;
  category: FeatureCategory;
  keywords: string[];
  icon: string;
  color: string;
  mode: FeatureMode;
  /** Required for popup-view, side-panel, or full-tab */
  loadView?: () => Promise<{ default: FeatureComponent }>;
  /** Required for instant-action */
  actionId?: string;
}

const FRECENCY_KEY = 'shell:frecency';
const PINNED_KEY = 'shell:pinned';

export interface FrecencyEntry {
  count: number;
  lastUsed: number;
}

export type FrecencyMap = Record<string, FrecencyEntry>;

export async function loadShellPrefs(): Promise<{
  frecency: FrecencyMap;
  pinned: string[];
}> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const res = await chrome.storage.local.get([FRECENCY_KEY, PINNED_KEY]);
      return {
        frecency: (res[FRECENCY_KEY] as FrecencyMap) ?? {},
        pinned: (res[PINNED_KEY] as string[]) ?? [],
      };
    }
  } catch {
    // Fallback for non-extension preview
  }
  return { frecency: {}, pinned: [] };
}

export async function recordFeatureUsage(id: string, current: FrecencyMap): Promise<FrecencyMap> {
  const prev = current[id] ?? { count: 0, lastUsed: 0 };
  const next: FrecencyMap = {
    ...current,
    [id]: { count: prev.count + 1, lastUsed: Date.now() },
  };
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      await chrome.storage.local.set({ [FRECENCY_KEY]: next });
    }
  } catch {
    // Non-fatal
  }
  return next;
}

export async function togglePinnedFeature(id: string, current: string[]): Promise<string[]> {
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [id, ...current];
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      await chrome.storage.local.set({ [PINNED_KEY]: next });
    }
  } catch {
    // Non-fatal
  }
  return next;
}

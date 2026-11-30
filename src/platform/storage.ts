/**
 * Namespaced storage helper ensuring features never collide or leak keys.
 */
export function createFeatureStorage(featureId: string) {
  const prefix = `feat:${featureId}:`;
  const fullKey = (key: string) => `${prefix}${key}`;

  return {
    async get<T>(key: string, fallback: T): Promise<T> {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          const storageKey = fullKey(key);
          const result = await chrome.storage.local.get(storageKey);
          return (result[storageKey] as T) ?? fallback;
        }
        const raw = localStorage.getItem(fullKey(key));
        return raw ? (JSON.parse(raw) as T) : fallback;
      } catch {
        return fallback;
      }
    },

    async set<T>(key: string, value: T): Promise<void> {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          await chrome.storage.local.set({ [fullKey(key)]: value });
          return;
        }
        localStorage.setItem(fullKey(key), JSON.stringify(value));
      } catch {
        // Non-fatal
      }
    },

    async remove(key: string): Promise<void> {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          await chrome.storage.local.remove(fullKey(key));
          return;
        }
        localStorage.removeItem(fullKey(key));
      } catch {
        // Non-fatal
      }
    },
  };
}

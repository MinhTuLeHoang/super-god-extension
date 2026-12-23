export const DEBUG_LOGS_KEY = 'debug:logs';
const MAX_LOGS_PER_TAG = 100;

export type DebugLogLevel = 'info' | 'warn' | 'error';

export interface DebugLogEntry {
  ts: number;
  level: DebugLogLevel;
  message: string;
  data?: unknown;
}

export type DebugLogStore = Record<string, DebugLogEntry[]>;

export interface DebugLogOptions {
  level?: DebugLogLevel;
  data?: unknown;
}

// Serialize writes so rapid log calls across tags never clobber each other.
let writeChain: Promise<void> = Promise.resolve();

function hasChromeStorage(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local);
}

export async function loadDebugLogs(): Promise<DebugLogStore> {
  try {
    if (hasChromeStorage()) {
      const res = await chrome.storage.local.get(DEBUG_LOGS_KEY);
      const store = res[DEBUG_LOGS_KEY];
      return store && typeof store === 'object' ? (store as DebugLogStore) : {};
    }
    const raw = localStorage.getItem(DEBUG_LOGS_KEY);
    return raw ? (JSON.parse(raw) as DebugLogStore) : {};
  } catch {
    return {};
  }
}

async function saveDebugLogs(store: DebugLogStore): Promise<void> {
  try {
    if (hasChromeStorage()) {
      await chrome.storage.local.set({ [DEBUG_LOGS_KEY]: store });
      return;
    }
    localStorage.setItem(DEBUG_LOGS_KEY, JSON.stringify(store));
  } catch {
    // Non-fatal
  }
}

/**
 * Persists a log entry under one or more tags in local storage.
 * Writes are serialized and capped per tag to prevent unbounded growth.
 */
export function appendDebugLog(
  tags: string | string[],
  message: string,
  options?: DebugLogOptions,
): Promise<void> {
  const tagList = [...new Set((Array.isArray(tags) ? tags : [tags]).map((t) => t.trim()).filter(Boolean))];
  if (tagList.length === 0) return Promise.resolve();

  const entry: DebugLogEntry = {
    ts: Date.now(),
    level: options?.level ?? 'info',
    message,
    ...(options?.data !== undefined ? { data: options.data } : {}),
  };

  writeChain = writeChain
    .then(async () => {
      const store = await loadDebugLogs();
      for (const tag of tagList) {
        const list = Array.isArray(store[tag]) ? store[tag] : [];
        const next = [...list, entry];
        store[tag] = next.length > MAX_LOGS_PER_TAG ? next.slice(next.length - MAX_LOGS_PER_TAG) : next;
      }
      await saveDebugLogs(store);
    })
    .catch(() => {
      // Non-fatal
    });

  return writeChain;
}

export async function clearDebugLogs(tag?: string): Promise<DebugLogStore> {
  let nextStore: DebugLogStore = {};
  writeChain = writeChain
    .then(async () => {
      if (!tag) {
        nextStore = {};
        await saveDebugLogs(nextStore);
        return;
      }
      const store = await loadDebugLogs();
      delete store[tag];
      nextStore = store;
      await saveDebugLogs(nextStore);
    })
    .catch(() => {
      // Non-fatal
    });
  await writeChain;
  return nextStore;
}

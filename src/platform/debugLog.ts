export const DEBUG_LOGS_KEY = 'debug:logs';
const MAX_LOGS_PER_TAG = 100;
const FLUSH_DELAY_MS = 300;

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

interface PendingLog {
  tags: string[];
  entry: DebugLogEntry;
}

// Buffer in RAM so logging during startup is a pure array push and never waits on storage warmup.
let pendingQueue: PendingLog[] = [];
let flushTimer: ReturnType<typeof setTimeout> | undefined;
let flushListenersBound = false;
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

function bindFlushListeners(): void {
  if (flushListenersBound || typeof window === 'undefined') return;
  flushListenersBound = true;
  window.addEventListener('pagehide', () => {
    void flushDebugLogs();
  });
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        void flushDebugLogs();
      }
    });
  }
}

/**
 * Flushes all buffered logs to storage in a single serialized read/merge/write cycle.
 */
export function flushDebugLogs(): Promise<void> {
  if (flushTimer !== undefined) {
    clearTimeout(flushTimer);
    flushTimer = undefined;
  }
  if (pendingQueue.length === 0) return writeChain;

  const batch = pendingQueue;
  pendingQueue = [];

  writeChain = writeChain
    .then(async () => {
      const store = await loadDebugLogs();
      for (const item of batch) {
        for (const tag of item.tags) {
          const list = Array.isArray(store[tag]) ? store[tag] : [];
          const next = [...list, item.entry];
          store[tag] =
            next.length > MAX_LOGS_PER_TAG ? next.slice(next.length - MAX_LOGS_PER_TAG) : next;
        }
      }
      await saveDebugLogs(store);
    })
    .catch(() => {
      // Non-fatal
    });

  return writeChain;
}

function scheduleFlush(): void {
  bindFlushListeners();
  if (flushTimer !== undefined) return;
  flushTimer = setTimeout(() => {
    flushTimer = undefined;
    void flushDebugLogs();
  }, FLUSH_DELAY_MS);
}

/**
 * Enqueues a log entry under one or more tags in memory and schedules a batched async flush.
 * Never triggers storage IPC synchronously on the caller's path.
 */
export function appendDebugLog(
  tags: string | string[],
  message: string,
  options?: DebugLogOptions,
): void {
  const tagList = [
    ...new Set((Array.isArray(tags) ? tags : [tags]).map((t) => t.trim()).filter(Boolean)),
  ];
  if (tagList.length === 0) return;

  pendingQueue.push({
    tags: tagList,
    entry: {
      ts: Date.now(),
      level: options?.level ?? 'info',
      message,
      ...(options?.data !== undefined ? { data: options.data } : {}),
    },
  });

  scheduleFlush();
}

export async function clearDebugLogs(tag?: string): Promise<DebugLogStore> {
  await flushDebugLogs();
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

import { For, Show, createMemo, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import { createFeatureStorage } from '@/platform/storage';

interface SettingsConfig {
  autoCloseAfterAction: boolean;
  confirmBeforeDelete: boolean;
  defaultOpenMode: 'popup-view' | 'side-panel';
  toastDurationMs: 1500 | 2400 | 4000;
}

interface StorageEntry {
  key: string;
  namespace: string;
  bytes: number;
}

const DEFAULT_CONFIG: SettingsConfig = {
  autoCloseAfterAction: false,
  confirmBeforeDelete: true,
  defaultOpenMode: 'popup-view',
  toastDurationMs: 2400,
};

const CHROME_LOCAL_QUOTA_BYTES = 10 * 1024 * 1024; // 10 MB in MV3
const LOCAL_STORAGE_QUOTA_BYTES = 5 * 1024 * 1024; // ~5 MB fallback

const storage = createFeatureStorage('settings');
const encoder = new TextEncoder();

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getNamespace(key: string): string {
  if (key.startsWith('feat:')) {
    const parts = key.split(':');
    return parts.length >= 2 ? `feat:${parts[1]}` : 'feature';
  }
  if (key.startsWith('shell:')) return 'shell';
  return 'other';
}

function measureEntryBytes(key: string, value: unknown): number {
  const serialized = typeof value === 'string' ? value : JSON.stringify(value ?? null);
  return encoder.encode(key).length + encoder.encode(serialized).length;
}

function isChromeStorageAvailable(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local);
}

export default function SettingsFeature(props: FeatureViewProps) {
  const [config, setConfig] = createSignal<SettingsConfig>(DEFAULT_CONFIG);
  const [entries, setEntries] = createSignal<StorageEntry[]>([]);
  const [totalBytes, setTotalBytes] = createSignal(0);
  const [quotaBytes, setQuotaBytes] = createSignal(CHROME_LOCAL_QUOTA_BYTES);
  const [confirmClearAll, setConfirmClearAll] = createSignal(false);
  const [pendingDeleteKey, setPendingDeleteKey] = createSignal<string | null>(null);

  const loadStorageStats = async () => {
    if (isChromeStorageAvailable()) {
      const all = await chrome.storage.local.get(undefined);
      const list: StorageEntry[] = Object.entries(all)
        .map(([key, value]) => ({
          key,
          namespace: getNamespace(key),
          bytes: measureEntryBytes(key, value),
        }))
        .sort((a, b) => b.bytes - a.bytes);

      let usedBytes = list.reduce<number>((sum, item) => sum + item.bytes, 0);
      if (typeof chrome.storage.local.getBytesInUse === 'function') {
        try {
          usedBytes = await chrome.storage.local.getBytesInUse(undefined);
        } catch {
          // Keep calculated size as fallback
        }
      }

      setQuotaBytes(chrome.storage.local.QUOTA_BYTES ?? CHROME_LOCAL_QUOTA_BYTES);
      setTotalBytes(usedBytes);
      setEntries(list);
      return;
    }

    const list: StorageEntry[] = Object.keys(localStorage)
      .map((key) => {
        const val = localStorage.getItem(key) ?? '';
        return {
          key,
          namespace: getNamespace(key),
          bytes: encoder.encode(key).length + encoder.encode(val).length,
        };
      })
      .sort((a, b) => b.bytes - a.bytes);

    setQuotaBytes(LOCAL_STORAGE_QUOTA_BYTES);
    setTotalBytes(list.reduce<number>((sum, item) => sum + item.bytes, 0));
    setEntries(list);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (pendingDeleteKey() !== null || confirmClearAll()) {
        setPendingDeleteKey(null);
        setConfirmClearAll(false);
      } else {
        props.onBack();
      }
    }
  };

  onMount(async () => {
    window.addEventListener('keydown', handleKeyDown);
    const saved = await storage.get<Partial<SettingsConfig>>('config', {});
    setConfig({ ...DEFAULT_CONFIG, ...saved });
    await loadStorageStats();
  });

  onCleanup(() => {
    window.removeEventListener('keydown', handleKeyDown);
  });

  const updateConfig = async <K extends keyof SettingsConfig>(key: K, value: SettingsConfig[K]) => {
    const next = { ...config(), [key]: value };
    setConfig(next);
    await storage.set('config', next);
    await loadStorageStats();
    props.onNotify('Settings saved', 'success');
  };

  const resetConfig = async () => {
    setConfig(DEFAULT_CONFIG);
    await storage.set('config', DEFAULT_CONFIG);
    await loadStorageStats();
    props.onNotify('Settings reset to defaults', 'info');
  };

  const deleteStorageKey = async (key: string) => {
    if (config().confirmBeforeDelete && pendingDeleteKey() !== key) {
      setPendingDeleteKey(key);
      return;
    }

    setPendingDeleteKey(null);
    if (isChromeStorageAvailable()) {
      await chrome.storage.local.remove(key);
    } else {
      localStorage.removeItem(key);
    }
    await loadStorageStats();
    props.onNotify(`Deleted "${key}"`, 'info');
  };

  const clearAllStorage = async () => {
    if (!confirmClearAll()) {
      setConfirmClearAll(true);
      return;
    }

    setConfirmClearAll(false);
    setPendingDeleteKey(null);
    if (isChromeStorageAvailable()) {
      await chrome.storage.local.clear();
    } else {
      localStorage.clear();
    }
    setConfig(DEFAULT_CONFIG);
    await loadStorageStats();
    props.onNotify('All local storage cleared', 'success');
  };

  const usagePercent = createMemo(() => {
    const quota = quotaBytes();
    if (quota <= 0) return 0;
    return Math.min(100, (totalBytes() / quota) * 100);
  });

  return (
    <div class="flex h-full flex-col gap-3 p-3">
      {/* Configuration Section */}
      <section class="rounded-lg border border-white/10 bg-[#111827] p-3">
        <div class="mb-2.5 flex items-center justify-between">
          <h2 class="text-xs font-semibold tracking-wide text-slate-200 uppercase">
            Preferences
          </h2>
          <button
            type="button"
            onClick={resetConfig}
            class="cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-slate-400 hover:bg-white/5 hover:text-slate-200"
          >
            Reset
          </button>
        </div>

        <div class="space-y-2.5 text-xs">
          <label class="flex cursor-pointer items-center justify-between gap-2">
            <div>
              <div class="font-medium text-slate-200">Auto-close after instant action</div>
              <div class="text-[11px] text-slate-500">Close popup when command finishes</div>
            </div>
            <input
              type="checkbox"
              checked={config().autoCloseAfterAction}
              onChange={(e) => updateConfig('autoCloseAfterAction', e.currentTarget.checked)}
              class="h-4 w-4 cursor-pointer accent-[#a855f7]"
            />
          </label>

          <label class="flex cursor-pointer items-center justify-between gap-2">
            <div>
              <div class="font-medium text-slate-200">Confirm before deleting storage</div>
              <div class="text-[11px] text-slate-500">Ask twice before removing a key</div>
            </div>
            <input
              type="checkbox"
              checked={config().confirmBeforeDelete}
              onChange={(e) => updateConfig('confirmBeforeDelete', e.currentTarget.checked)}
              class="h-4 w-4 cursor-pointer accent-[#a855f7]"
            />
          </label>

          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="font-medium text-slate-200">Default open mode</div>
              <div class="text-[11px] text-slate-500">Where views prefer to launch</div>
            </div>
            <select
              value={config().defaultOpenMode}
              onChange={(e) =>
                updateConfig(
                  'defaultOpenMode',
                  e.currentTarget.value as SettingsConfig['defaultOpenMode'],
                )
              }
              class="cursor-pointer rounded border border-white/10 bg-[#0b0f19] px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-[#a855f7]/60"
            >
              <option value="popup-view">Popup View</option>
              <option value="side-panel">Side Panel</option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="font-medium text-slate-200">Toast duration</div>
              <div class="text-[11px] text-slate-500">Notification auto-dismiss delay</div>
            </div>
            <select
              value={config().toastDurationMs}
              onChange={(e) =>
                updateConfig(
                  'toastDurationMs',
                  Number(e.currentTarget.value) as SettingsConfig['toastDurationMs'],
                )
              }
              class="cursor-pointer rounded border border-white/10 bg-[#0b0f19] px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-[#a855f7]/60"
            >
              <option value={1500}>1.5s</option>
              <option value={2400}>2.4s</option>
              <option value={4000}>4.0s</option>
            </select>
          </div>
        </div>
      </section>

      {/* Storage Inspector & Cleanup Section */}
      <section class="flex min-h-0 flex-1 flex-col rounded-lg border border-white/10 bg-[#111827] p-3">
        <div class="mb-2 flex items-center justify-between">
          <div>
            <h2 class="text-xs font-semibold tracking-wide text-slate-200 uppercase">
              Storage Usage
            </h2>
            <div class="text-[11px] text-slate-400">
              {formatBytes(totalBytes())} / {formatBytes(quotaBytes())} ({entries().length} keys)
            </div>
          </div>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              onClick={loadStorageStats}
              class="cursor-pointer rounded border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300 hover:bg-white/10"
            >
              Refresh
            </button>
            <Show when={entries().length > 0}>
              <button
                type="button"
                onClick={clearAllStorage}
                class={`cursor-pointer rounded border px-2 py-1 text-[11px] font-medium ${
                  confirmClearAll()
                    ? 'border-rose-500/60 bg-rose-500/20 text-rose-200'
                    : 'border-rose-500/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20'
                }`}
              >
                {confirmClearAll() ? 'Confirm Clear All' : 'Clear All'}
              </button>
            </Show>
          </div>
        </div>

        {/* Usage Progress Bar */}
        <div class="mb-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            class="h-full rounded-full bg-[#a855f7] transition-all duration-200"
            style={{ width: `${Math.max(usagePercent(), totalBytes() > 0 ? 2 : 0)}%` }}
          />
        </div>

        {/* Key List */}
        <div class="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-0.5">
          <Show
            when={entries().length > 0}
            fallback={
              <div class="rounded-md border border-dashed border-white/10 p-4 text-center text-xs text-slate-500">
                Storage is empty.
              </div>
            }
          >
            <For each={entries()}>
              {(entry) => (
                <div class="flex items-center justify-between gap-2 rounded-md border border-white/5 bg-[#0b0f19] px-2.5 py-1.5">
                  <div class="min-w-0 flex-1">
                    <div class="truncate text-xs font-medium text-slate-200">{entry.key}</div>
                    <div class="flex items-center gap-2 text-[11px] text-slate-500">
                      <span class="rounded bg-white/5 px-1 py-0.2 text-[10px] text-slate-400">
                        {entry.namespace}
                      </span>
                      <span>{formatBytes(entry.bytes)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteStorageKey(entry.key)}
                    class={`cursor-pointer rounded px-2 py-1 text-[11px] ${
                      pendingDeleteKey() === entry.key
                        ? 'bg-rose-500/20 font-medium text-rose-300'
                        : 'text-slate-400 hover:bg-rose-500/10 hover:text-rose-400'
                    }`}
                  >
                    {pendingDeleteKey() === entry.key ? 'Confirm?' : 'Delete'}
                  </button>
                </div>
              )}
            </For>
          </Show>
        </div>
      </section>
    </div>
  );
}

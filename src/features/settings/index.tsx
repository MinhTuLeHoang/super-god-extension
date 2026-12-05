import { For, Show, createMemo, createSignal, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import { createFeatureStorage } from '@/platform/storage';
import { useEscapeKey } from '@/platform/useEscapeKey';
import { ConfirmButton } from '@/components/ConfirmButton';
import { EmptyState } from '@/components/EmptyState';
import { Tooltip, type TooltipPosition, computeTooltipPosition } from '@/components/Tooltip';

interface SettingsConfig {
  launchMode: 'popup' | 'centered-window' | 'side-panel';
  autoCloseAfterAction: boolean;
  confirmBeforeDelete: boolean;
  defaultOpenMode: 'popup-view' | 'side-panel';
  toastDurationMs: 1500 | 2400 | 4000;
}

interface StorageEntry {
  id: string;
  key: string;
  source: 'chrome-local' | 'local-storage' | 'indexeddb';
  ownerId: string;
  ownerLabel: string;
  bytes: number | null;
  deletable: boolean;
}

interface OwnerGroup {
  ownerId: string;
  ownerLabel: string;
  color: string;
  totalBytes: number;
  deletableBytes: number;
  protectedBytes: number;
  entries: StorageEntry[];
}

interface BarSegment {
  id: string;
  label: string;
  color: string;
  bytes: number;
  percent: number;
}

interface ChromeStorageEstimate extends StorageEstimate {
  usageDetails?: {
    indexedDB?: number;
    caches?: number;
    serviceWorkerRegistrations?: number;
  };
}

const DEFAULT_CONFIG: SettingsConfig = {
  launchMode: 'popup',
  autoCloseAfterAction: false,
  confirmBeforeDelete: true,
  defaultOpenMode: 'side-panel',
  toastDurationMs: 2400,
};

const PROTECTED_KEYS = new Set([
  'feat:settings:config',
  'shell:pinned',
  'shell:pendingSidePanelFeature',
]);

const OWNER_COLORS: Record<string, string> = {
  'feat:quick-note': '#00f3ff',
  'feat:qr-generator': '#22d3ee',
  'feat:settings': '#ffffff',
  'feat:sort-tabs': '#f59e0b',
  shell: '#3b82f6',
  indexeddb: '#94a3b8',
  other: '#64748b',
};

const FALLBACK_PALETTE = ['#ec4899', '#14b8a6', '#f97316', '#8b5cf6'];

const CHROME_LOCAL_QUOTA_BYTES = 10 * 1024 * 1024; // 10 MB in MV3
const LOCAL_STORAGE_QUOTA_BYTES = 5 * 1024 * 1024; // ~5 MB fallback

const storage = createFeatureStorage('settings');
const encoder = new TextEncoder();

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getOwnerMeta(key: string): { ownerId: string; ownerLabel: string } {
  if (key.startsWith('feat:')) {
    const parts = key.split(':');
    const featId = parts[1] ?? 'unknown';
    const label = featId
      .split('-')
      .map((w) => (w === 'qr' || w === 'ocr' ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');
    return { ownerId: `feat:${featId}`, ownerLabel: label };
  }
  if (key.startsWith('shell:')) {
    return { ownerId: 'shell', ownerLabel: 'Shell' };
  }
  return { ownerId: 'other', ownerLabel: 'Other' };
}

function getOwnerColor(ownerId: string): string {
  if (OWNER_COLORS[ownerId]) return OWNER_COLORS[ownerId];
  let hash = 0;
  for (let i = 0; i < ownerId.length; i++) {
    hash = (hash * 31 + ownerId.charCodeAt(i)) | 0;
  }
  return FALLBACK_PALETTE[Math.abs(hash) % FALLBACK_PALETTE.length];
}

function getOwnerSortPriority(id: string): number {
  if (id === 'indexeddb' || id === 'indexeddb-origin') return 0;
  if (id === 'feat:settings') return 1;
  return 2;
}

function compareByOwnerPriorityAndBytes(
  aId: string,
  aBytes: number,
  bId: string,
  bBytes: number,
): number {
  const priorityDiff = getOwnerSortPriority(aId) - getOwnerSortPriority(bId);
  if (priorityDiff !== 0) return priorityDiff;
  return bBytes - aBytes;
}

function measureEntryBytes(key: string, value: unknown): number {
  const serialized = typeof value === 'string' ? value : JSON.stringify(value ?? null);
  return encoder.encode(key).length + encoder.encode(serialized).length;
}

function isChromeStorageAvailable(): boolean {
  return typeof chrome !== 'undefined' && Boolean(chrome.storage?.local);
}

function getExtensionVersion(): string {
  if (typeof chrome !== 'undefined' && chrome.runtime?.getManifest) {
    return chrome.runtime.getManifest().version;
  }
  return 'dev';
}

const MODIFIER_LABELS: Record<string, string> = {
  '⇧': 'Shift',
  '⌘': 'Cmd',
  '⌥': 'Opt',
  '⌃': 'Ctrl',
};

function formatShortcutKeys(raw: string): string[] {
  if (!raw || raw === 'Not set') return ['Not set'];
  if (raw.includes('+')) return raw.split('+').map((k) => k.trim());
  return Array.from(raw).map((ch) => MODIFIER_LABELS[ch] ?? ch);
}

export default function SettingsFeature(props: FeatureViewProps) {
  const [config, setConfig] = createSignal<SettingsConfig>(DEFAULT_CONFIG);
  const [entries, setEntries] = createSignal<StorageEntry[]>([]);
  const [localBytes, setLocalBytes] = createSignal(0);
  const [localQuotaBytes, setLocalQuotaBytes] = createSignal(CHROME_LOCAL_QUOTA_BYTES);
  const [originBytes, setOriginBytes] = createSignal(0);
  const [originQuotaBytes, setOriginQuotaBytes] = createSignal(0);
  const [indexedDbBytes, setIndexedDbBytes] = createSignal(0);
  const [shortcut, setShortcut] = createSignal<string>('Cmd+Shift+K');
  const [hoveredSegment, setHoveredSegment] = createSignal<{
    seg: BarSegment;
    pos: TooltipPosition;
  } | null>(null);
  let barContainerRef!: HTMLDivElement;

  const loadShortcut = async () => {
    if (typeof chrome !== 'undefined' && chrome.commands?.getAll) {
      try {
        const commands = await chrome.commands.getAll();
        const actionCmd = commands.find((c) => c.name === '_execute_action');
        setShortcut(actionCmd?.shortcut || 'Not set');
      } catch {
        // Ignore in non-extension preview
      }
    }
  };

  const openShortcutsPage = async () => {
    if (typeof chrome !== 'undefined' && chrome.tabs?.create) {
      await chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
    }
  };

  const loadStorageStats = async () => {
    const collected: StorageEntry[] = [];

    if (isChromeStorageAvailable()) {
      const all = await chrome.storage.local.get(undefined);
      for (const [key, value] of Object.entries(all)) {
        const meta = getOwnerMeta(key);
        collected.push({
          id: `chrome-local:${key}`,
          key,
          source: 'chrome-local',
          ownerId: meta.ownerId,
          ownerLabel: meta.ownerLabel,
          bytes: measureEntryBytes(key, value),
          deletable: !PROTECTED_KEYS.has(key),
        });
      }

      let usedBytes = collected.reduce<number>((sum, item) => sum + (item.bytes ?? 0), 0);
      if (typeof chrome.storage.local.getBytesInUse === 'function') {
        try {
          usedBytes = await chrome.storage.local.getBytesInUse(undefined);
        } catch {
          // Keep calculated size as fallback
        }
      }

      setLocalQuotaBytes(chrome.storage.local.QUOTA_BYTES ?? CHROME_LOCAL_QUOTA_BYTES);
      setLocalBytes(usedBytes);
    } else {
      for (const key of Object.keys(localStorage)) {
        const val = localStorage.getItem(key) ?? '';
        const meta = getOwnerMeta(key);
        collected.push({
          id: `local-storage:${key}`,
          key,
          source: 'local-storage',
          ownerId: meta.ownerId,
          ownerLabel: meta.ownerLabel,
          bytes: encoder.encode(key).length + encoder.encode(val).length,
          deletable: !PROTECTED_KEYS.has(key),
        });
      }
      setLocalQuotaBytes(LOCAL_STORAGE_QUOTA_BYTES);
      setLocalBytes(collected.reduce<number>((sum, item) => sum + (item.bytes ?? 0), 0));
    }

    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      try {
        const estimate = (await navigator.storage.estimate()) as ChromeStorageEstimate;
        setOriginBytes(estimate.usage ?? 0);
        setOriginQuotaBytes(estimate.quota ?? 0);
        setIndexedDbBytes(estimate.usageDetails?.indexedDB ?? estimate.usage ?? 0);
      } catch {
        setOriginBytes(0);
        setOriginQuotaBytes(0);
        setIndexedDbBytes(0);
      }
    }

    if (typeof indexedDB !== 'undefined' && typeof indexedDB.databases === 'function') {
      try {
        const dbs = await indexedDB.databases();
        for (const db of dbs) {
          if (!db.name) continue;
          collected.push({
            id: `indexeddb:${db.name}`,
            key: db.name,
            source: 'indexeddb',
            ownerId: 'indexeddb',
            ownerLabel: 'IndexedDB',
            bytes: null,
            deletable: true,
          });
        }
      } catch {
        // Ignore if blocked
      }
    }

    collected.sort((a, b) => (b.bytes ?? -1) - (a.bytes ?? -1));
    setEntries(collected);
  };

  useEscapeKey(() => props.onBack());

  onMount(async () => {
    const saved = await storage.get<Partial<SettingsConfig>>('config', {});
    setConfig({ ...DEFAULT_CONFIG, ...saved });
    await Promise.all([loadStorageStats(), loadShortcut()]);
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

  const deleteEntries = async (targets: StorageEntry[]) => {
    const chromeKeys = targets.filter((t) => t.source === 'chrome-local').map((t) => t.key);
    const localKeys = targets.filter((t) => t.source === 'local-storage').map((t) => t.key);
    const idbNames = targets.filter((t) => t.source === 'indexeddb').map((t) => t.key);

    if (chromeKeys.length > 0 && isChromeStorageAvailable()) {
      await chrome.storage.local.remove(chromeKeys);
    }
    for (const key of localKeys) {
      localStorage.removeItem(key);
    }
    for (const name of idbNames) {
      await new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase(name);
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
        req.onblocked = () => resolve();
      });
    }
  };

  const removeSingleEntry = async (entry: StorageEntry) => {
    if (!entry.deletable) return;
    await deleteEntries([entry]);
    await loadStorageStats();
    props.onNotify(`Deleted "${entry.key}"`, 'info');
  };

  const clearDeletableStorage = async () => {
    const deletables = entries().filter((item) => item.deletable);
    await deleteEntries(deletables);
    await loadStorageStats();
    props.onNotify(`Cleared ${deletables.length} deletable item(s)`, 'success');
  };

  const deletableCount = createMemo(() => entries().filter((e) => e.deletable).length);
  const totalAllBytes = createMemo(() => localBytes() + originBytes());

  const ownerGroups = createMemo<OwnerGroup[]>(() => {
    const map = new Map<string, OwnerGroup>();

    for (const entry of entries()) {
      let group = map.get(entry.ownerId);
      if (!group) {
        group = {
          ownerId: entry.ownerId,
          ownerLabel: entry.ownerLabel,
          color: getOwnerColor(entry.ownerId),
          totalBytes: 0,
          deletableBytes: 0,
          protectedBytes: 0,
          entries: [],
        };
        map.set(entry.ownerId, group);
      }

      const size = entry.bytes ?? 0;
      group.totalBytes += size;
      if (entry.deletable) {
        group.deletableBytes += size;
      } else {
        group.protectedBytes += size;
      }
      group.entries.push(entry);
    }

    return Array.from(map.values()).sort((a, b) =>
      compareByOwnerPriorityAndBytes(a.ownerId, a.totalBytes, b.ownerId, b.totalBytes),
    );
  });

  const barSegments = createMemo<BarSegment[]>(() => {
    const total = totalAllBytes();
    if (total <= 0) return [];

    const segments: BarSegment[] = ownerGroups()
      .filter((g) => g.ownerId !== 'indexeddb' && g.totalBytes > 0)
      .map((g) => ({
        id: g.ownerId,
        label: g.ownerLabel,
        color: g.color,
        bytes: g.totalBytes,
        percent: (g.totalBytes / total) * 100,
      }));

    if (originBytes() > 0) {
      segments.push({
        id: 'indexeddb-origin',
        label: 'IndexedDB / Origin',
        color: OWNER_COLORS.indexeddb,
        bytes: originBytes(),
        percent: (originBytes() / total) * 100,
      });
    }

    return segments.sort((a, b) =>
      compareByOwnerPriorityAndBytes(a.id, a.bytes, b.id, b.bytes),
    );
  });

  return (
    <div class="flex flex-col gap-3 p-3">
      {/* Configuration Section */}
      <section class="rounded-lg border border-white/10 bg-[#111827] p-3">
        <div class="mb-2.5 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <h2 class="text-xs font-semibold tracking-wide text-slate-200 uppercase">
              Preferences
            </h2>
            <span class="rounded border border-white/10 bg-[#0b0f19] px-1.5 py-0.5 font-mono text-[10px] text-[#00f3ff]">
              v{getExtensionVersion()}
            </span>
          </div>
          <button
            type="button"
            onClick={resetConfig}
            class="cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-slate-400 hover:bg-white/5 hover:text-slate-200"
          >
            Reset
          </button>
        </div>

        <div class="space-y-2.5 text-xs">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="font-medium text-slate-200">Global hotkey</div>
              <div class="text-[11px] text-slate-500">Toggle extension anywhere</div>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex items-center gap-1">
                <For each={formatShortcutKeys(shortcut())}>
                  {(key) => (
                    <kbd class="inline-flex min-w-[24px] items-center justify-center rounded border border-white/15 bg-[#0b0f19] px-1.5 py-0.5 text-xs font-medium text-[#00f3ff] shadow-sm">
                      {key}
                    </kbd>
                  )}
                </For>
              </div>
              <button
                type="button"
                onClick={openShortcutsPage}
                class="cursor-pointer rounded border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300 hover:bg-white/10"
              >
                Change
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="font-medium text-slate-200">Launch mode</div>
              <div class="text-[11px] text-slate-500">How extension opens</div>
            </div>
            <select
              value={config().launchMode}
              onChange={(e) =>
                updateConfig('launchMode', e.currentTarget.value as SettingsConfig['launchMode'])
              }
              class="cursor-pointer rounded border border-white/10 bg-[#0b0f19] px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-[#a855f7]/60"
            >
              <option value="popup">Popup (default)</option>
              <option value="centered-window">Centered Window</option>
              <option value="side-panel">Side Panel</option>
            </select>
          </div>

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
              <div class="font-medium text-slate-200">Settings open mode</div>
              <div class="text-[11px] text-slate-500">Where Settings page opens</div>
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
              <option value="side-panel">Side Panel (default)</option>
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
              <option value={2400}>2.4s (default)</option>
              <option value={4000}>4.0s</option>
            </select>
          </div>
        </div>
      </section>

      {/* Storage Inspector & Cleanup Section */}
      <section class="flex flex-col rounded-lg border border-white/10 bg-[#111827] p-3">
        <div class="mb-3 flex items-start justify-between gap-2">
          <div class="space-y-1">
            <h2 class="text-xs font-semibold tracking-wide text-slate-200 uppercase">
              Total Storage Usage
            </h2>
            <div class="text-xs font-medium text-[#00f3ff]">
              Total: {formatBytes(totalAllBytes())} ({entries().length} items)
            </div>
            <div class="flex flex-col gap-0.5 text-[11px] leading-tight text-slate-400">
              <span>
                Local: {formatBytes(localBytes())} / {formatBytes(localQuotaBytes())}
              </span>
              <span>
                IndexedDB/Origin: {formatBytes(indexedDbBytes())}
                <Show when={originQuotaBytes() > 0}>
                  {' '}
                  / {formatBytes(originQuotaBytes())}
                </Show>
              </span>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={loadStorageStats}
              class="cursor-pointer rounded border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300 hover:bg-white/10"
            >
              Refresh
            </button>
            <Show when={deletableCount() > 0}>
              <ConfirmButton
                label="Clear Deletable"
                confirmLabel="Confirm Clear"
                variant="danger"
                class="px-2 py-1 text-[11px]"
                onConfirm={clearDeletableStorage}
              />
            </Show>
          </div>
        </div>

        {/* macOS-style Segmented Storage Bar with Instant Tooltip */}
        <div ref={barContainerRef} class="relative mb-2.5">
          <Tooltip
            visible={hoveredSegment() !== null}
            position={hoveredSegment()?.pos ?? { x: 0, arrowX: 0, align: 'center' }}
          >
            <Show when={hoveredSegment()}>
              {(tip) => (
                <>
                  <span
                    class="inline-block h-2 w-2 rounded-full"
                    style={{ 'background-color': tip().seg.color }}
                  />
                  <span class="font-medium">{tip().seg.label}:</span>
                  <span class="text-[#00f3ff]">{formatBytes(tip().seg.bytes)}</span>
                  <span class="text-slate-400">({tip().seg.percent.toFixed(1)}%)</span>
                </>
              )}
            </Show>
          </Tooltip>

          <div
            class="flex h-3 w-full gap-[2px] overflow-hidden rounded-md bg-white/10 p-[1px]"
            onMouseLeave={() => setHoveredSegment(null)}
          >
            <Show
              when={barSegments().length > 0}
              fallback={<div class="h-full w-full rounded bg-white/5" />}
            >
              <For each={barSegments()}>
                {(seg) => (
                  <div
                    onMouseEnter={(e) =>
                      setHoveredSegment({
                        seg,
                        pos: computeTooltipPosition(barContainerRef, e.currentTarget),
                      })
                    }
                    class="h-full min-w-[4px] cursor-pointer first:rounded-l last:rounded-r transition-opacity duration-150 hover:opacity-85"
                    style={{
                      width: `${seg.percent}%`,
                      'background-color': seg.color,
                    }}
                  />
                )}
              </For>
            </Show>
          </div>
        </div>

        {/* Legend */}
        <Show when={barSegments().length > 0}>
          <div class="mb-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-300">
            <For each={barSegments()}>
              {(seg) => (
                <div class="flex items-center gap-1.5">
                  <span
                    class="inline-block h-2 w-2 rounded-full"
                    style={{ 'background-color': seg.color }}
                  />
                  <span>{seg.label}</span>
                  <span class="text-slate-500">({formatBytes(seg.bytes)})</span>
                </div>
              )}
            </For>
          </div>
        </Show>

        {/* Per-Feature & Shell Breakdown */}
        <div class="space-y-2.5">
          <Show
            when={ownerGroups().length > 0}
            fallback={<EmptyState message="No storage data found." />}
          >
            <For each={ownerGroups()}>
              {(group) => (
                <div class="rounded-md border border-white/10 bg-[#0b0f19] p-2.5">
                  {/* Group Header */}
                  <div class="mb-2 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5">
                      <span
                        class="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ 'background-color': group.color }}
                      />
                      <span class="text-xs font-semibold text-slate-100">{group.ownerLabel}</span>
                      <span class="text-[11px] text-slate-400">
                        ({formatBytes(group.totalBytes)})
                      </span>
                    </div>

                    <div class="flex items-center gap-2 text-[10px]">
                      <span class="rounded bg-emerald-500/10 px-1.5 py-0.5 text-emerald-300">
                        Deletable: {formatBytes(group.deletableBytes)}
                      </span>
                      <span class="rounded bg-amber-500/10 px-1.5 py-0.5 text-amber-300">
                        Protected: {formatBytes(group.protectedBytes)}
                      </span>
                    </div>
                  </div>

                  {/* Key Rows */}
                  <div class="space-y-1">
                    <For each={group.entries}>
                      {(entry) => (
                        <div class="flex items-center justify-between gap-2 rounded border border-white/5 bg-[#111827]/70 px-2 py-1">
                          <div class="min-w-0 flex-1">
                            <div class="truncate font-mono text-[11px] text-slate-200">
                              {entry.key}
                            </div>
                            <div class="text-[10px] text-slate-500">
                              {entry.bytes !== null ? formatBytes(entry.bytes) : 'IndexedDB'}
                            </div>
                          </div>

                          <Show
                            when={entry.deletable}
                            fallback={
                              <span class="rounded border border-amber-500/20 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
                                Protected
                              </span>
                            }
                          >
                            <ConfirmButton
                              label="Delete"
                              requireConfirm={config().confirmBeforeDelete}
                              onConfirm={() => removeSingleEntry(entry)}
                            />
                          </Show>
                        </div>
                      )}
                    </For>
                  </div>
                </div>
              )}
            </For>
          </Show>
        </div>
      </section>
    </div>
  );
}

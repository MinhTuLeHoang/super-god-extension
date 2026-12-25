import { For, Show, createMemo, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import {
  DEBUG_LOGS_KEY,
  type DebugLogEntry,
  type DebugLogLevel,
  type DebugLogStore,
  clearDebugLogs,
  flushDebugLogs,
  loadDebugLogs,
} from '@/platform/debugLog';
import { useEscapeKey } from '@/platform/useEscapeKey';
import { ConfirmButton } from '@/components/ConfirmButton';
import { EmptyState } from '@/components/EmptyState';

type LevelFilter = 'all' | DebugLogLevel;

const LEVEL_BADGE_CLASSES: Record<DebugLogLevel, string> = {
  info: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  warn: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  error: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
};

function formatTimestamp(ts: number): string {
  const d = new Date(ts);
  const pad = (n: number, len = 2) => String(n).padStart(len, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
}

function formatData(data: unknown): string {
  if (typeof data === 'string') return data;
  try {
    return JSON.stringify(data, null, 2);
  } catch {
    return String(data);
  }
}

export default function DebugLogsView(props: FeatureViewProps) {
  const [store, setStore] = createSignal<DebugLogStore>({});
  const [selectedTag, setSelectedTag] = createSignal<string>('all');
  const [levelFilter, setLevelFilter] = createSignal<LevelFilter>('all');
  const [searchQuery, setSearchQuery] = createSignal('');
  const [collapsedTags, setCollapsedTags] = createSignal<Record<string, boolean>>({});
  const [loading, setLoading] = createSignal(true);

  useEscapeKey(() => props.onBack());

  const refresh = async () => {
    setLoading(true);
    await flushDebugLogs();
    const next = await loadDebugLogs();
    setStore(next);
    setLoading(false);
  };

  const handleStorageChange = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ) => {
    if (areaName !== 'local') return;
    const logChange = changes[DEBUG_LOGS_KEY];
    if (logChange) {
      const next = logChange.newValue;
      setStore(next && typeof next === 'object' ? (next as DebugLogStore) : {});
    }
  };

  const storageEvents = typeof chrome !== 'undefined' ? chrome.storage?.onChanged : undefined;

  onMount(() => {
    void refresh();
    storageEvents?.addListener(handleStorageChange);
  });

  onCleanup(() => {
    storageEvents?.removeListener(handleStorageChange);
  });

  const tags = createMemo(() =>
    Object.keys(store())
      .filter((tag) => Array.isArray(store()[tag]) && store()[tag].length > 0)
      .sort((a, b) => a.localeCompare(b)),
  );

  const totalCount = createMemo(() =>
    tags().reduce((sum, tag) => sum + (store()[tag]?.length ?? 0), 0),
  );

  const activeTag = createMemo(() => {
    const current = selectedTag();
    return current !== 'all' && !tags().includes(current) ? 'all' : current;
  });

  const groupedLogs = createMemo<Array<{ tag: string; entries: DebugLogEntry[] }>>(() => {
    const q = searchQuery().trim().toLowerCase();
    const level = levelFilter();
    const tagFilter = activeTag();

    const targetTags = tagFilter === 'all' ? tags() : tags().filter((t) => t === tagFilter);
    const groups: Array<{ tag: string; entries: DebugLogEntry[] }> = [];

    for (const tag of targetTags) {
      const raw = store()[tag] ?? [];
      const filtered = raw
        .filter((entry) => {
          if (level !== 'all' && entry.level !== level) return false;
          if (!q) return true;
          const inMsg = entry.message.toLowerCase().includes(q);
          const inTag = tag.toLowerCase().includes(q);
          const inData =
            entry.data !== undefined && formatData(entry.data).toLowerCase().includes(q);
          return inMsg || inTag || inData;
        })
        .slice()
        .reverse();

      if (filtered.length > 0) {
        groups.push({ tag, entries: filtered });
      }
    }

    return groups;
  });

  const toggleCollapse = (tag: string) => {
    setCollapsedTags((prev) => ({ ...prev, [tag]: !prev[tag] }));
  };

  const handleCopyJson = async () => {
    const payload: DebugLogStore = {};
    for (const group of groupedLogs()) {
      payload[group.tag] = group.entries;
    }
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      props.onNotify('Copied filtered logs as JSON', 'success');
    } catch {
      props.onNotify('Failed to copy logs', 'error');
    }
  };

  const handleClear = async (tag?: string) => {
    const next = await clearDebugLogs(tag);
    setStore(next);
    if (tag && activeTag() === tag) {
      setSelectedTag('all');
    }
    props.onNotify(tag ? `Cleared tag "${tag}"` : 'Cleared all debug logs', 'success');
  };

  return (
    <div class="flex h-full flex-col gap-2.5 p-3 text-slate-100">
      {/* Toolbar */}
      <div class="flex items-center gap-1.5">
        <input
          type="text"
          value={searchQuery()}
          onInput={(e) => setSearchQuery(e.currentTarget.value)}
          placeholder="Filter tag, message, or data..."
          class="min-w-0 flex-1 rounded-md border border-white/10 bg-[#111827] px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-[#00f3ff]/40"
        />
        <select
          value={levelFilter()}
          onChange={(e) => setLevelFilter(e.currentTarget.value as LevelFilter)}
          class="rounded-md border border-white/10 bg-[#111827] px-2 py-1.5 text-[11px] text-slate-200 outline-none focus:border-[#00f3ff]/40"
        >
          <option value="all">All</option>
          <option value="info">Info</option>
          <option value="warn">Warn</option>
          <option value="error">Error</option>
        </select>
        <button
          type="button"
          onClick={() => void refresh()}
          class="cursor-pointer rounded-md border border-white/10 bg-white/[0.04] px-2 py-1.5 text-[11px] text-slate-300 hover:bg-white/[0.08] hover:text-white"
        >
          Refresh
        </button>
      </div>

      {/* Tag pills */}
      <Show when={tags().length > 0}>
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedTag('all')}
            class={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${
              activeTag() === 'all'
                ? 'border-[#00f3ff]/40 bg-[#00f3ff]/15 text-[#00f3ff]'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-slate-200'
            }`}
          >
            All ({totalCount()})
          </button>
          <For each={tags()}>
            {(tag) => {
              const count = () => store()[tag]?.length ?? 0;
              const isActive = () => activeTag() === tag;
              return (
                <button
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  class={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] transition-colors ${
                    isActive()
                      ? 'border-amber-400/40 bg-amber-400/15 text-amber-300'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-slate-200'
                  }`}
                >
                  #{tag} ({count()})
                </button>
              );
            }}
          </For>
        </div>
      </Show>

      {/* Action bar */}
      <div class="flex items-center justify-between gap-2 text-[11px]">
        <span class="text-slate-500">
          {groupedLogs().reduce((sum, g) => sum + g.entries.length, 0)} entries across{' '}
          {groupedLogs().length} tag(s)
        </span>
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            disabled={groupedLogs().length === 0}
            onClick={() => void handleCopyJson()}
            class="cursor-pointer rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-300 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Copy JSON
          </button>
          <Show when={activeTag() !== 'all'}>
            <ConfirmButton
              label={`Clear #${activeTag()}`}
              confirmLabel="Confirm?"
              onConfirm={() => void handleClear(activeTag())}
              class="px-2 py-0.5 text-[11px]"
            />
          </Show>
          <Show when={totalCount() > 0}>
            <ConfirmButton
              label="Clear All"
              confirmLabel="Sure?"
              variant="danger"
              onConfirm={() => void handleClear()}
              class="px-2 py-0.5 text-[11px]"
            />
          </Show>
        </div>
      </div>

      {/* Grouped log list */}
      <div class="min-h-0 flex-1 overflow-y-auto pr-0.5">
        <Show
          when={!loading()}
          fallback={<p class="py-8 text-center text-xs text-slate-500">Loading logs...</p>}
        >
          <Show
            when={groupedLogs().length > 0}
            fallback={
              <EmptyState
                message={
                  totalCount() === 0
                    ? 'No debug logs yet. Open the popup or trigger a feature to record persisted logs.'
                    : 'No logs match filter. Try clearing the search text or changing the tag/level filter.'
                }
                class="p-6 text-xs"
              />
            }
          >
            <div class="flex flex-col gap-2">
              <For each={groupedLogs()}>
                {(group) => {
                  const isCollapsed = () => Boolean(collapsedTags()[group.tag]);
                  return (
                    <section class="overflow-hidden rounded-lg border border-white/10 bg-[#111827]">
                      <button
                        type="button"
                        onClick={() => toggleCollapse(group.tag)}
                        class="flex w-full cursor-pointer items-center justify-between bg-white/[0.03] px-2.5 py-1.5 text-left hover:bg-white/[0.06]"
                      >
                        <div class="flex items-center gap-2">
                          <span class="text-[11px] font-semibold text-amber-300">#{group.tag}</span>
                          <span class="rounded bg-white/[0.06] px-1.5 py-0.2 text-[10px] text-slate-400">
                            {group.entries.length}
                          </span>
                        </div>
                        <span class="text-[10px] text-slate-500">
                          {isCollapsed() ? 'Show' : 'Hide'}
                        </span>
                      </button>

                      <Show when={!isCollapsed()}>
                        <div class="divide-y divide-white/[0.06]">
                          <For each={group.entries}>
                            {(entry) => (
                              <div class="px-2.5 py-2 text-[11px]">
                                <div class="flex items-start gap-2">
                                  <span
                                    class={`shrink-0 rounded border px-1 py-0.2 text-[9px] font-semibold uppercase ${LEVEL_BADGE_CLASSES[entry.level]}`}
                                  >
                                    {entry.level}
                                  </span>
                                  <span class="min-w-0 flex-1 break-words text-slate-200">
                                    {entry.message}
                                  </span>
                                  <span class="shrink-0 font-mono text-[10px] text-slate-500">
                                    {formatTimestamp(entry.ts)}
                                  </span>
                                </div>
                                <Show when={entry.data !== undefined}>
                                  <pre class="mt-1.5 mb-0 overflow-x-auto rounded border border-white/[0.06] bg-[#0b0f19] p-1.5 font-mono text-[10px] leading-relaxed text-slate-400">
                                    {formatData(entry.data)}
                                  </pre>
                                </Show>
                              </div>
                            )}
                          </For>
                        </div>
                      </Show>
                    </section>
                  );
                }}
              </For>
            </div>
          </Show>
        </Show>
      </div>
    </div>
  );
}

import { For, Show, createEffect, createMemo, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureManifest } from '@/registry/types';
import { closeShellSurface } from '@/platform/closeSurface';
import { appendDebugLog } from '@/platform/debugLog';
import { ShellIcon } from '@/components/ShellIcon';
import { filterAndRankFeatures } from './fuzzy';
import type { FrecencyMap } from './frecency';

interface CommandPaletteProps {
  features: FeatureManifest[];
  frecency: FrecencyMap;
  pinned: string[];
  onExecute: (feature: FeatureManifest, overrideMode?: 'side-panel' | 'full-tab') => void;
  onTogglePin: (id: string) => void;
}

export function CommandPalette(props: CommandPaletteProps) {
  let inputRef!: HTMLInputElement;
  const [query, setQuery] = createSignal('');
  const [selectedIndex, setSelectedIndex] = createSignal(0);

  onMount(() => {
    const rafId = requestAnimationFrame(() => {
      const focusStart = performance.now();
      inputRef?.focus();
      const focusMs = Number((performance.now() - focusStart).toFixed(1));
      const sinceNavMs = Number(performance.now().toFixed(1));
      appendDebugLog(['popup', 'perf'], `palette input focused in ${focusMs} ms`, {
        data: { focusMs, sinceNavMs },
      });
    });
    onCleanup(() => cancelAnimationFrame(rafId));
  });

  const filtered = createMemo(() =>
    filterAndRankFeatures(props.features, query(), props.frecency, props.pinned),
  );

  createEffect(() => {
    const len = filtered().length;
    if (selectedIndex() >= len) {
      setSelectedIndex(Math.max(0, len - 1));
    }
  });

  const selectedFeature = createMemo(() => filtered()[selectedIndex()]);

  const handleKeyDown = (e: KeyboardEvent) => {
    const list = filtered();

    if (e.key === 'ArrowDown' || (e.ctrlKey && e.key.toLowerCase() === 'n')) {
      e.preventDefault();
      if (list.length > 0) {
        setSelectedIndex((i) => (i + 1) % list.length);
      }
      return;
    }

    if (e.key === 'ArrowUp' || (e.ctrlKey && e.key.toLowerCase() === 'p')) {
      e.preventDefault();
      if (list.length > 0) {
        setSelectedIndex((i) => (i - 1 + list.length) % list.length);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const target = selectedFeature();
      if (target) {
        props.onExecute(target);
      }
      return;
    }

    if (e.key === 'Escape') {
      if (query()) {
        e.preventDefault();
        setQuery('');
        setSelectedIndex(0);
        return;
      }
      closeShellSurface();
    }
  };

  return (
    <div class="flex h-full flex-col bg-[#0b0f19] text-slate-100" onKeyDown={handleKeyDown}>
      {/* Raycast Search Header */}
      <div class="flex items-center gap-2.5 border-b border-white/10 px-3.5 py-3">
        <ShellIcon name="search" class="h-4 w-4 shrink-0 text-[#00f3ff]" />
        <input
          ref={inputRef}
          type="text"
          value={query()}
          onInput={(e) => {
            setQuery(e.currentTarget.value);
            setSelectedIndex(0);
          }}
          placeholder="Search commands, > actions, @ notes, # tabs..."
          class="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
        />
        <span class="super-god-logo shrink-0 cursor-default rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-wider select-none">
          <span>SUPER GOD</span>
        </span>
      </div>

      {/* Results List */}
      <div class="flex-1 overflow-y-auto px-2 py-2">
        <Show
          when={filtered().length > 0}
          fallback={
            <div class="flex h-full flex-col items-center justify-center text-center text-xs text-slate-500">
              <p class="m-0">No matching commands for "{query()}"</p>
              <p class="mt-1 text-[11px] text-slate-600">Try &gt; action, @ note, or # tab</p>
            </div>
          }
        >
          <For each={filtered()}>
            {(item, index) => {
              const isSelected = () => index() === selectedIndex();
              const isPinned = () => props.pinned.includes(item.id);
              return (
                <button
                  type="button"
                  onClick={() => props.onExecute(item)}
                  class={`mb-1 flex w-full cursor-pointer items-center gap-3 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                    isSelected()
                      ? 'border-[#00f3ff]/40 bg-[#172033]'
                      : 'border-transparent bg-transparent hover:border-white/[0.08] hover:bg-white/[0.04]'
                  }`}
                >
                  <div
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04]"
                    style={{ color: item.color }}
                  >
                    <ShellIcon name={item.icon} />
                  </div>

                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5">
                      <span class="truncate text-[13px] font-medium text-slate-100">
                        {item.title}
                      </span>
                      <Show when={isPinned()}>
                        <span class="rounded bg-[#00f3ff]/15 px-1 py-0.2 text-[9px] font-semibold uppercase text-[#00f3ff]">
                          Pinned
                        </span>
                      </Show>
                    </div>
                    <p class="m-0 truncate text-[11px] text-slate-400">{item.subtitle}</p>
                  </div>

                  <span class="shrink-0 rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[10px] text-slate-400">
                    {item.mode === 'instant-action' ? 'Action' : item.mode === 'side-panel' ? 'Panel' : 'View'}
                  </span>
                </button>
              );
            }}
          </For>
        </Show>
      </div>

      {/* Raycast Footer Bar */}
      <div class="flex items-center justify-between border-t border-white/10 bg-[#0d1322] px-3.5 py-1.5 text-[10px] text-slate-500">
        <div class="flex items-center gap-3">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
        </div>
        <span>Esc Close</span>
      </div>
    </div>
  );
}

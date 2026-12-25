import { ErrorBoundary, Show, Suspense, createSignal, lazy, onCleanup, onMount } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { featureRegistry } from '@/registry/features.manifest';
import type { FeatureComponent, FeatureManifest } from '@/registry/types';
import { sendSwMessage } from '@/platform/messaging';
import { closeShellSurface } from '@/platform/closeSurface';
import { createFeatureStorage } from '@/platform/storage';
import { appendDebugLog } from '@/platform/debugLog';
import { ShellIcon } from '@/components/ShellIcon';
import { Toast } from '@/components/Toast';
import { CommandPalette } from './palette/CommandPalette';
import {
  type FrecencyMap,
  loadShellPrefs,
  recordFeatureUsage,
  togglePinnedFeature,
} from './palette/frecency';

interface ActiveFeatureView {
  manifest: FeatureManifest;
  Component: FeatureComponent;
}

interface ToastState {
  message: string;
  type: 'info' | 'success' | 'error';
}

interface ShellSettings {
  autoCloseAfterAction: boolean;
  defaultOpenMode: 'popup-view' | 'side-panel';
  toastDurationMs: number;
}

const DEFAULT_SHELL_SETTINGS: ShellSettings = {
  autoCloseAfterAction: false,
  defaultOpenMode: 'side-panel',
  toastDurationMs: 2400,
};

const settingsStorage = createFeatureStorage('settings');

export function AppShell() {
  const [viewStack, setViewStack] = createSignal<ActiveFeatureView[]>([]);
  const [frecency, setFrecency] = createSignal<FrecencyMap>({});
  const [pinned, setPinned] = createSignal<string[]>([]);
  const [toast, setToast] = createSignal<ToastState | null>(null);
  const [settings, setSettings] = createSignal<ShellSettings>(DEFAULT_SHELL_SETTINGS);

  let toastTimer: number | undefined;

  const handleStorageChange = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ) => {
    if (areaName !== 'local') return;
    const configChange = changes['feat:settings:config'];
    if (configChange?.newValue) {
      setSettings({
        ...DEFAULT_SHELL_SETTINGS,
        ...(configChange.newValue as Partial<ShellSettings>),
      });
    }
  };

  const storageEvents = typeof chrome !== 'undefined' ? chrome.storage?.onChanged : undefined;

  onMount(() => {
    const rafId = requestAnimationFrame(() => {
      void (async () => {
        const mountStart = performance.now();
        storageEvents?.addListener(handleStorageChange);

        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          try {
            const res = await chrome.storage.local.get([
              'shell:frecency',
              'shell:pinned',
              'feat:settings:config',
              'shell:pendingFeature',
            ]);
            const storageMs = performance.now() - mountStart;
            if (res['shell:frecency']) {
              setFrecency(res['shell:frecency'] as FrecencyMap);
            }
            if (Array.isArray(res['shell:pinned'])) {
              setPinned(res['shell:pinned'] as string[]);
            }
            if (res['feat:settings:config']) {
              setSettings({
                ...DEFAULT_SHELL_SETTINGS,
                ...(res['feat:settings:config'] as Partial<ShellSettings>),
              });
            }

            const pendingId = res['shell:pendingFeature'] as string | undefined;
            if (pendingId) {
              void chrome.storage.local.remove('shell:pendingFeature');
              const target = featureRegistry.find((f) => f.id === pendingId);
              if (target) void handleExecute(target);
            }
            const totalMountMs = Number((performance.now() - mountStart).toFixed(1));
            const sinceNavMs = Number(performance.now().toFixed(1));
            appendDebugLog(
              ['app-shell', 'perf'],
              `storage hydrated in ${storageMs.toFixed(1)} ms (mount: ${totalMountMs} ms)`,
              {
                data: {
                  storageMs: Number(storageMs.toFixed(1)),
                  totalMountMs,
                  sinceNavMs,
                  ...(pendingId ? { pendingFeature: pendingId } : {}),
                },
              },
            );
          } catch {
            // Fallback for non-extension preview
          }
        } else {
          const [prefs, savedSettings] = await Promise.all([
            loadShellPrefs(),
            settingsStorage.get<Partial<ShellSettings>>('config', {}),
          ]);
          setFrecency(prefs.frecency);
          setPinned(prefs.pinned);
          setSettings({ ...DEFAULT_SHELL_SETTINGS, ...savedSettings });
        }
      })();
    });

    onCleanup(() => {
      cancelAnimationFrame(rafId);
      storageEvents?.removeListener(handleStorageChange);
    });
  });

  const notify = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setToast({ message, type });
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => setToast(null), settings().toastDurationMs);
  };

  const popView = () => {
    setViewStack((prev) => prev.slice(0, -1));
  };

  const handleTogglePin = async (id: string) => {
    const next = await togglePinnedFeature(id, pinned());
    setPinned(next);
  };

  const handleExecute = async (
    feature: FeatureManifest,
    overrideMode?: 'side-panel' | 'full-tab',
  ) => {
    const updatedFrecency = await recordFeatureUsage(feature.id, frecency());
    setFrecency(updatedFrecency);

    const targetMode =
      overrideMode ??
      (feature.id === 'settings' ? settings().defaultOpenMode : feature.mode);

    if (targetMode === 'instant-action') {
      try {
        const res = await sendSwMessage({
          type: 'EXECUTE_ACTION',
          actionId: feature.actionId ?? feature.id,
        });
        notify(res.message ?? `${feature.title} completed`, res.ok ? 'success' : 'error');
        const isFloatingTool = feature.id === 'auto-click' || feature.id === 'search-screen';
        if (res.ok && (settings().autoCloseAfterAction || isFloatingTool)) {
          window.setTimeout(() => closeShellSurface(), isFloatingTool ? 120 : 350);
        }
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Action failed', 'error');
      }
      return;
    }

    if (targetMode === 'side-panel' && !window.location.pathname.includes('sidepanel')) {
      try {
        // Write pending feature without awaiting so chrome.sidePanel.open keeps the user gesture
        void chrome.storage.local.set({ 'shell:pendingSidePanelFeature': feature.id });

        const win = await chrome.windows.getLastFocused({ windowTypes: ['normal'] });
        const windowId = win?.id;

        if (windowId !== undefined) {
          await chrome.sidePanel.open({ windowId });
          closeShellSurface();
        } else {
          notify('No browser window found', 'error');
        }
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Side Panel failed', 'error');
      }
      return;
    }

    if (targetMode === 'full-tab') {
      try {
        const url = chrome.runtime.getURL(`sidepanel/sidepanel.html?feature=${encodeURIComponent(feature.id)}`);
        await chrome.tabs.create({ url });
        closeShellSurface();
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Failed to open tab', 'error');
      }
      return;
    }

    if (feature.loadView) {
      const LazyComp = lazy(feature.loadView);
      setViewStack((prev) => [...prev, { manifest: feature, Component: LazyComp }]);
    }
  };

  const currentView = () => viewStack()[viewStack().length - 1];

  return (
    <div class="relative h-full w-full overflow-hidden bg-[#0b0f19] text-slate-100">
      <Show
        when={currentView()}
        fallback={
          <CommandPalette
            features={featureRegistry}
            frecency={frecency()}
            pinned={pinned()}
            onExecute={handleExecute}
            onTogglePin={handleTogglePin}
          />
        }
      >
        {(view) => (
          <div class="flex h-full flex-col">
            <header class="grid grid-cols-[1fr_auto_1fr] items-center border-b border-white/10 bg-[#0d1322] px-3 py-2">
              <button
                type="button"
                onClick={popView}
                class="flex cursor-pointer items-center gap-1.5 justify-self-start rounded px-1.5 py-1 text-xs text-slate-300 hover:bg-white/5 hover:text-white"
              >
                <ShellIcon name="back" class="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
              <span class="truncate text-center text-xs font-semibold text-slate-200">
                {view().manifest.title}
              </span>
              <button
                type="button"
                onClick={() => handleExecute(view().manifest, 'side-panel')}
                title="Open in Side Panel"
                class="cursor-pointer justify-self-end rounded p-1 text-slate-400 hover:bg-white/5 hover:text-[#00f3ff]"
              >
                <ShellIcon name="panel" class="h-3.5 w-3.5" />
              </button>
            </header>

            <main class="min-h-0 flex-1 overflow-y-auto">
              <ErrorBoundary
                fallback={(err, reset) => (
                  <div class="p-4 text-xs text-rose-300">
                    <p class="font-semibold">Error: {err?.message ?? 'Unknown'}</p>
                    <button
                      type="button"
                      onClick={() => {
                        reset();
                        popView();
                      }}
                      class="mt-2 cursor-pointer rounded border border-white/10 bg-white/5 px-2.5 py-1 text-slate-200"
                    >
                      Back
                    </button>
                  </div>
                )}
              >
                <Suspense
                  fallback={
                    <div class="flex h-full items-center justify-center text-xs text-slate-500">
                      Loading {view().manifest.title}...
                    </div>
                  }
                >
                  <Dynamic component={view().Component} onBack={popView} onNotify={notify} />
                </Suspense>
              </ErrorBoundary>
            </main>
          </div>
        )}
      </Show>

      <Toast toast={toast()} />
    </div>
  );
}

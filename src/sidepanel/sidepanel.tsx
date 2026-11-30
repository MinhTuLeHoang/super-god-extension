import { ErrorBoundary, Show, Suspense, createSignal, lazy, onCleanup, onMount } from 'solid-js';
import { render } from 'solid-js/web';
import '@/shell/styles/app.css';
import { featureRegistry } from '@/registry/features.manifest';
import type { FeatureComponent, FeatureManifest } from '@/registry/types';
import { AppShell } from '@/shell/AppShell';

function SidePanelHost() {
  const [manifest, setManifest] = createSignal<FeatureManifest | null>(null);
  const [ViewComp, setViewComp] = createSignal<FeatureComponent | null>(null);
  const [toast, setToast] = createSignal<string | null>(null);

  const openFeatureById = (featureId: string | null) => {
    if (!featureId) return;
    const found = featureRegistry.find((item) => item.id === featureId);
    if (found?.loadView) {
      setManifest(found);
      setViewComp(() => lazy(found.loadView!));
    }
  };

  const handleStorageChange = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ) => {
    if (areaName !== 'local') return;
    const pending = changes['shell:pendingSidePanelFeature']?.newValue as string | undefined;
    if (pending) {
      openFeatureById(pending);
      void chrome.storage.local.remove('shell:pendingSidePanelFeature');
    }
  };

  onMount(async () => {
    if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
      chrome.storage.onChanged.addListener(handleStorageChange);
    }

    const params = new URLSearchParams(window.location.search);
    let featureId = params.get('feature');

    if (!featureId && typeof chrome !== 'undefined' && chrome.storage?.local) {
      const res = await chrome.storage.local.get('shell:pendingSidePanelFeature');
      featureId = (res['shell:pendingSidePanelFeature'] as string | undefined) ?? null;
      if (featureId) {
        await chrome.storage.local.remove('shell:pendingSidePanelFeature');
      }
    }

    openFeatureById(featureId);
  });

  onCleanup(() => {
    if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    }
  });

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  return (
    <Show when={manifest() && ViewComp()} fallback={<AppShell />}>
      <div class="flex min-h-screen flex-col bg-[#0b0f19] text-slate-100">
        <header class="flex items-center justify-between border-b border-white/10 bg-[#0d1322] px-4 py-2.5">
          <span class="text-xs font-semibold text-slate-100">{manifest()!.title}</span>
          <button
            type="button"
            onClick={() => {
              setManifest(null);
              setViewComp(null);
            }}
            class="cursor-pointer rounded border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300 hover:border-[#00f3ff]/40"
          >
            All Commands
          </button>
        </header>
        <main class="flex-1">
          <ErrorBoundary
            fallback={(err) => (
              <div class="p-4 text-xs text-rose-300">
                Feature crashed: {err?.message ?? 'Unknown error'}
              </div>
            )}
          >
            <Suspense
              fallback={
                <div class="p-6 text-center text-xs text-slate-500">Loading workspace...</div>
              }
            >
              {(() => {
                const Comp = ViewComp()!;
                return (
                  <Comp
                    onBack={() => {
                      setManifest(null);
                      setViewComp(null);
                    }}
                    onNotify={notify}
                  />
                );
              })()}
            </Suspense>
          </ErrorBoundary>
        </main>
        <Show when={toast()}>
          {(msg) => (
            <div class="fixed right-3 bottom-3 left-3 rounded-lg border border-[#00f3ff]/40 bg-[#111827] px-3 py-2 text-xs text-slate-100 shadow-lg">
              {msg()}
            </div>
          )}
        </Show>
      </div>
    </Show>
  );
}

const root = document.getElementById('root');
if (root) {
  render(() => <SidePanelHost />, root);
}

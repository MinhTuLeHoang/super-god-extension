import { Show, createEffect, createMemo, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import { createWorkerClient } from '@/platform/compute/worker-client';
import { useEscapeKey } from '@/platform/useEscapeKey';
import { EmptyState } from '@/components/EmptyState';
import type { QrWorkerRequest, QrWorkerResponse } from './qr.worker';

type EcLevel = 'L' | 'M' | 'Q' | 'H';
type EcSetting = 'auto' | EcLevel;
type SizeSetting = 'auto' | 256 | 512 | 768 | 1024;

const encoder = new TextEncoder();
const QR_CACHE_KEY = 'feat:qr-generator:last-state';
const LEGACY_QR_CACHE_KEY = 'qr-generator:last-state';
const QR_CACHE_TTL_MS = 60 * 60 * 1000;

interface QrCacheEntry {
  text: string;
  svg: string;
  ecSetting: EcSetting;
  sizeSetting: SizeSetting;
  savedAt: number;
}

async function loadQrCache(): Promise<QrCacheEntry | null> {
  try {
    let raw: QrCacheEntry | undefined;
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const res = await chrome.storage.local.get(QR_CACHE_KEY);
      raw = res[QR_CACHE_KEY] as QrCacheEntry | undefined;
      void chrome.storage.local.remove(LEGACY_QR_CACHE_KEY);
    } else {
      const str = localStorage.getItem(QR_CACHE_KEY);
      if (str) raw = JSON.parse(str) as QrCacheEntry;
      localStorage.removeItem(LEGACY_QR_CACHE_KEY);
    }
    if (!raw || !raw.text || !raw.svg) return null;
    if (Date.now() - raw.savedAt >= QR_CACHE_TTL_MS) {
      await clearQrCache();
      return null;
    }
    return raw;
  } catch {
    return null;
  }
}

async function saveQrCache(entry: QrCacheEntry): Promise<void> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      await chrome.storage.local.set({ [QR_CACHE_KEY]: entry });
    } else {
      localStorage.setItem(QR_CACHE_KEY, JSON.stringify(entry));
    }
  } catch {
    // Ignore storage quota errors
  }
}

async function clearQrCache(): Promise<void> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      await chrome.storage.local.remove(QR_CACHE_KEY);
    } else {
      localStorage.removeItem(QR_CACHE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function computeRecommendedEc(byteLength: number): EcLevel {
  if (byteLength <= 150) return 'Q';
  if (byteLength <= 500) return 'M';
  return 'L';
}

function computeRecommendedSize(byteLength: number): 512 | 768 | 1024 {
  if (byteLength <= 150) return 512;
  if (byteLength <= 500) return 768;
  return 1024;
}

export default function QrGeneratorFeature(props: FeatureViewProps) {
  let inputRef!: HTMLTextAreaElement;
  const [text, setText] = createSignal('');
  const [showAdvanced, setShowAdvanced] = createSignal(false);
  const [ecSetting, setEcSetting] = createSignal<EcSetting>('auto');
  const [sizeSetting, setSizeSetting] = createSignal<SizeSetting>('auto');
  const [svgMarkup, setSvgMarkup] = createSignal<string | null>(null);
  const [errorMsg, setErrorMsg] = createSignal<string | null>(null);
  const [generating, setGenerating] = createSignal(false);

  const worker = createWorkerClient<QrWorkerRequest, QrWorkerResponse>(
    () => new Worker(new URL('./qr.worker.ts', import.meta.url), { type: 'module' }),
    15_000,
  );

  let latestRequestId = 0;
  let debounceTimer: number | undefined;
  let hydrated = false;
  let restoredKey: string | null = null;

  useEscapeKey(() => props.onBack());

  onMount(async () => {
    inputRef.focus();
    const cached = await loadQrCache();
    if (cached) {
      restoredKey = `${cached.text}::${cached.ecSetting === 'auto' ? computeRecommendedEc(encoder.encode(cached.text).length) : cached.ecSetting}`;
      setEcSetting(cached.ecSetting);
      setSizeSetting(cached.sizeSetting);
      setSvgMarkup(cached.svg);
      setText(cached.text);
    }
    hydrated = true;
  });

  onCleanup(() => {
    if (debounceTimer) window.clearTimeout(debounceTimer);
    worker.dispose();
  });

  const byteLength = createMemo(() => encoder.encode(text().trim()).length);

  const effectiveEc = createMemo<EcLevel>(() => {
    const setting = ecSetting();
    return setting === 'auto' ? computeRecommendedEc(byteLength()) : setting;
  });

  const effectiveSize = createMemo<number>(() => {
    const setting = sizeSetting();
    return setting === 'auto' ? computeRecommendedSize(byteLength()) : setting;
  });

  createEffect(() => {
    const raw = text().trim();
    const level = effectiveEc();

    if (debounceTimer) window.clearTimeout(debounceTimer);

    if (!raw) {
      latestRequestId += 1;
      setSvgMarkup(null);
      setErrorMsg(null);
      setGenerating(false);
      if (hydrated) void clearQrCache();
      return;
    }

    const currentKey = `${raw}::${level}`;
    if (restoredKey === currentKey) {
      restoredKey = null;
      return;
    }

    const reqId = ++latestRequestId;
    setGenerating(true);

    debounceTimer = window.setTimeout(async () => {
      try {
        const res = await worker.run({ id: reqId, text: raw, ecLevel: level });
        if (res.id !== latestRequestId) return;
        if (res.error) {
          setErrorMsg(res.error);
          setSvgMarkup(null);
        } else {
          setErrorMsg(null);
          const svg = res.svg ?? null;
          setSvgMarkup(svg);
          if (svg) {
            void saveQrCache({
              text: raw,
              svg,
              ecSetting: ecSetting(),
              sizeSetting: sizeSetting(),
              savedAt: Date.now(),
            });
          }
        }
      } catch (err) {
        if (reqId !== latestRequestId) return;
        setErrorMsg(err instanceof Error ? err.message : 'Worker error');
        setSvgMarkup(null);
      } finally {
        if (reqId === latestRequestId) {
          setGenerating(false);
        }
      }
    }, 80);
  });

  const renderSvgToCanvas = (svg: string, size: number): Promise<HTMLCanvasElement> =>
    new Promise((resolve, reject) => {
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to render QR image'));
      };
      img.src = url;
    });

  const canvasToBlob = (canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> =>
    new Promise((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error(`Failed to encode ${mime}`))),
        mime,
        quality,
      );
    });

  const copyWebp = async () => {
    const svg = svgMarkup();
    if (!svg) return;
    try {
      const canvas = await renderSvgToCanvas(svg, effectiveSize());
      const supportsWebp =
        typeof ClipboardItem !== 'undefined' &&
        (typeof ClipboardItem.supports !== 'function' || ClipboardItem.supports('image/webp'));

      if (supportsWebp) {
        try {
          const webpBlob = await canvasToBlob(canvas, 'image/webp', 0.92);
          await navigator.clipboard.write([new ClipboardItem({ 'image/webp': webpBlob })]);
          props.onNotify(`WebP (${effectiveSize()}px) copied`, 'success');
          return;
        } catch {
          // Fallback to PNG if browser clipboard rejects image/webp
        }
      }

      const pngBlob = await canvasToBlob(canvas, 'image/png');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
      props.onNotify(`Copied image (${effectiveSize()}px PNG fallback)`, 'success');
    } catch {
      props.onNotify('Failed to copy image', 'error');
    }
  };

  const downloadPng = async () => {
    const svg = svgMarkup();
    if (!svg) return;
    try {
      const size = effectiveSize();
      const canvas = await renderSvgToCanvas(svg, size);
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `qr-${size}px-${Date.now()}.png`;
      a.click();
      props.onNotify(`PNG (${size}px) downloaded`, 'success');
    } catch {
      props.onNotify('Failed to export PNG', 'error');
    }
  };

  const useCurrentTabUrl = async () => {
    if (typeof chrome === 'undefined' || !chrome.windows?.getLastFocused) return;
    try {
      const win = await chrome.windows.getLastFocused({ windowTypes: ['normal'], populate: true });
      const activeTab = win?.tabs?.find((t) => t.active);
      if (activeTab?.url) {
        setText(activeTab.url);
      } else {
        props.onNotify('No active tab URL found', 'info');
      }
    } catch {
      props.onNotify('Could not read active tab URL', 'error');
    }
  };

  return (
    <div class="flex flex-col gap-3 p-3">
      {/* Input Controls */}
      <div class="rounded-lg border border-white/10 bg-[#111827] p-2.5">
        <div class="mb-1.5 flex items-center justify-between gap-2">
          <span class="text-[11px] font-medium text-slate-300">Input Text / URL</span>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              onClick={useCurrentTabUrl}
              class="cursor-pointer rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300 hover:border-[#38bdf8]/40 hover:text-[#38bdf8]"
            >
              Current Tab URL
            </button>
            <Show when={text().length > 0}>
              <button
                type="button"
                onClick={() => setText('')}
                class="cursor-pointer rounded px-1.5 py-0.5 text-[10px] text-slate-400 hover:bg-white/5 hover:text-slate-200"
              >
                Clear
              </button>
            </Show>
          </div>
        </div>

        <textarea
          ref={inputRef}
          rows={3}
          value={text()}
          onInput={(e) => setText(e.currentTarget.value)}
          placeholder="Type or paste text/URL to auto-generate QR..."
          class="w-full resize-none rounded-md border border-white/10 bg-[#0b0f19] p-2 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-[#38bdf8]/60"
        />

        <div class="mt-2 flex items-center justify-between text-[11px]">
          <div class="flex items-center gap-2 text-slate-400">
            <span class="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-300">
              {ecSetting() === 'auto' && sizeSetting() === 'auto' ? 'Auto' : 'Custom'}:{' '}
              {effectiveEc()} • {effectiveSize()}px
            </span>
            <span class="text-[10px] text-slate-500">{text().trim().length} chars</span>
          </div>
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            class={`cursor-pointer rounded border px-2 py-0.5 text-[10px] ${
              showAdvanced()
                ? 'border-[#38bdf8]/50 bg-[#38bdf8]/15 text-[#38bdf8]'
                : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'
            }`}
          >
            {showAdvanced() ? 'Hide Advance' : 'Advance'}
          </button>
        </div>

        <Show when={showAdvanced()}>
          <div class="mt-2.5 grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5 text-[11px]">
            <label class="flex flex-col gap-1 text-slate-400">
              <span>Error correction</span>
              <select
                value={ecSetting()}
                onChange={(e) => setEcSetting(e.currentTarget.value as EcSetting)}
                class="cursor-pointer rounded border border-white/10 bg-[#0b0f19] px-1.5 py-1 text-[11px] text-slate-200 outline-none focus:border-[#38bdf8]/60"
              >
                <option value="auto">Auto (recommended)</option>
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30%)</option>
              </select>
            </label>

            <label class="flex flex-col gap-1 text-slate-400">
              <span>Export size</span>
              <select
                value={String(sizeSetting())}
                onChange={(e) => {
                  const val = e.currentTarget.value;
                  setSizeSetting(val === 'auto' ? 'auto' : (Number(val) as SizeSetting));
                }}
                class="cursor-pointer rounded border border-white/10 bg-[#0b0f19] px-1.5 py-1 text-[11px] text-slate-200 outline-none focus:border-[#38bdf8]/60"
              >
                <option value="auto">Auto (recommended)</option>
                <option value="256">256px</option>
                <option value="512">512px</option>
                <option value="768">768px</option>
                <option value="1024">1024px</option>
              </select>
            </label>
          </div>
        </Show>
      </div>

      {/* Output Preview */}
      <Show
        when={!errorMsg()}
        fallback={
          <div class="rounded-lg border border-rose-500/30 bg-rose-950/30 p-3 text-center text-xs text-rose-300">
            {errorMsg()}
          </div>
        }
      >
        <Show
          when={svgMarkup()}
          fallback={
            <EmptyState
              message={
                generating()
                  ? 'Generating QR in Web Worker...'
                  : 'Enter text above to generate a QR code.'
              }
              class="rounded-lg p-6 text-xs"
            />
          }
        >
          {(svg) => (
            <div class="flex flex-col items-center gap-2.5 rounded-lg border border-white/10 bg-[#111827] p-3">
              <div
                class="h-44 w-44 overflow-hidden rounded-xl bg-white p-2 shadow-lg [&>svg]:h-full [&>svg]:w-full"
                innerHTML={svg()}
              />
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyWebp}
                  class="cursor-pointer rounded-md border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-200 hover:border-[#38bdf8]/50 hover:text-[#38bdf8]"
                >
                  Copy WebP
                </button>
                <button
                  type="button"
                  onClick={downloadPng}
                  class="cursor-pointer rounded-md border border-[#38bdf8]/40 bg-[#38bdf8]/15 px-3 py-1 text-[11px] font-medium text-[#38bdf8] hover:bg-[#38bdf8]/25"
                >
                  Download PNG
                </button>
              </div>
            </div>
          )}
        </Show>
      </Show>
    </div>
  );
}

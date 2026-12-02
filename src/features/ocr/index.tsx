import { Show, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import { createWorkerClient } from '@/platform/compute/worker-client';
import { sendSwMessage } from '@/platform/messaging';
import { closeShellSurface } from '@/platform/closeSurface';
import { useEscapeKey } from '@/platform/useEscapeKey';
import { EmptyState } from '@/components/EmptyState';
import { getLocalAssetUrl } from './assets';
import { OcrBenchmarkView } from './benchmark/OcrBenchmarkView';
import type { CropRect, OcrTiming } from './ocrUtils';
import type { VieSvtrWorkerRequest, VieSvtrWorkerResponse } from './viesvtr.worker';

interface PendingOcrCapture {
  dataUrl: string;
  rect: CropRect;
}

function formatKb(bytes?: number): string {
  if (!bytes) return '0 B';
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(blob);
  });
}

let sharedWorker: ReturnType<
  typeof createWorkerClient<VieSvtrWorkerRequest, VieSvtrWorkerResponse>
> | null = null;
let sharedWarmupPromise: Promise<unknown> | null = null;

function getSharedOcrWorker() {
  if (!sharedWorker) {
    sharedWorker = createWorkerClient<VieSvtrWorkerRequest, VieSvtrWorkerResponse>(
      () => new Worker(new URL('./viesvtr.worker.ts', import.meta.url), { type: 'module' }),
      0,
    );
  }
  return sharedWorker;
}

function ensureWarmup(): Promise<unknown> {
  if (!sharedWarmupPromise) {
    sharedWarmupPromise = getSharedOcrWorker()
      .run({
        id: 0,
        warmupOnly: true,
        ortWasmPath: getLocalAssetUrl('ort/'),
        paddleModelBaseUrl: getLocalAssetUrl('paddle/'),
        vieSvtrModelUrl: getLocalAssetUrl('viesvtr/viesvtr_v7.onnx'),
      })
      .catch(() => {
        sharedWarmupPromise = null;
      });
  }
  return sharedWarmupPromise;
}

export default function OcrFeature(props: FeatureViewProps) {
  let fileInputRef!: HTMLInputElement;
  const [activeView, setActiveView] = createSignal<'scanner' | 'benchmark'>('scanner');
  const [originalPreviewUrl, setOriginalPreviewUrl] = createSignal<string | null>(null);
  const [previewUrl, setPreviewUrl] = createSignal<string | null>(null);
  const [resultText, setResultText] = createSignal('');
  const [confidence, setConfidence] = createSignal<number | null>(null);
  const [loading, setLoading] = createSignal(false);
  const [timing, setTiming] = createSignal<OcrTiming | null>(null);

  const worker = getSharedOcrWorker();

  let latestReqId = 0;

  useEscapeKey(() => {
    if (activeView() === 'benchmark') {
      setActiveView('scanner');
    } else {
      props.onBack();
    }
  });

  const runOcr = async (dataUrl: string, rect?: CropRect) => {
    const reqId = ++latestReqId;
    setPreviewUrl(null);
    setLoading(true);
    setConfidence(null);

    try {
      await ensureWarmup();
      const res = await worker.run({
        id: reqId,
        imageDataUrl: dataUrl,
        cropRect: rect,
        ortWasmPath: getLocalAssetUrl('ort/'),
        paddleModelBaseUrl: getLocalAssetUrl('paddle/'),
        vieSvtrModelUrl: getLocalAssetUrl('viesvtr/viesvtr_v7.onnx'),
      });
      if (res.id !== latestReqId) return;
      if (res.error) {
        props.onNotify(res.error, 'error');
        return;
      }
      setResultText(res.text ?? '');
      setConfidence(res.confidence ?? null);
      setTiming(res.timing ?? null);
      if (res.timing) {
        console.debug('[SuperGod OCR Timing]', res.timing);
      }
      setOriginalPreviewUrl(res.originalDataUrl ?? dataUrl);
      setPreviewUrl(null);
    } catch (err) {
      if (reqId !== latestReqId) return;
      props.onNotify(err instanceof Error ? err.message : 'OCR failed', 'error');
    } finally {
      if (reqId === latestReqId) setLoading(false);
    }
  };

  const handlePasteEvent = async (e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) {
          const dataUrl = await readBlobAsDataUrl(file);
          void runOcr(dataUrl);
        }
        return;
      }
    }
  };

  onMount(async () => {
    window.addEventListener('paste', handlePasteEvent);

    // Always pre-warm PaddleOCR WASM + models immediately when OCR view loads
    void ensureWarmup();

    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const res = await chrome.storage.local.get('shell:pendingOcrCapture');
      const pending = res['shell:pendingOcrCapture'] as PendingOcrCapture | undefined;
      if (pending?.dataUrl) {
        await chrome.storage.local.remove('shell:pendingOcrCapture');
        void runOcr(pending.dataUrl, pending.rect);
      }
    }
  });

  onCleanup(() => {
    window.removeEventListener('paste', handlePasteEvent);
  });

  const pasteFromClipboard = async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith('image/'));
        if (imgType) {
          const blob = await item.getType(imgType);
          const dataUrl = await readBlobAsDataUrl(blob);
          void runOcr(dataUrl);
          return;
        }
      }
      props.onNotify('No image found in clipboard', 'info');
    } catch {
      props.onNotify('Clipboard read blocked — try Cmd+V directly', 'error');
    }
  };

  const handleFileUpload = async (e: Event) => {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const dataUrl = await readBlobAsDataUrl(file);
    input.value = '';
    void runOcr(dataUrl);
  };

  const startScreenScan = async () => {
    try {
      const res = await sendSwMessage({ type: 'EXECUTE_ACTION', actionId: 'ocr-capture-start' });
      if (!res.ok) {
        props.onNotify(res.message ?? 'Cannot scan this page', 'error');
        return;
      }
      if (!window.location.pathname.includes('sidepanel')) {
        closeShellSurface();
      }
    } catch (err) {
      props.onNotify(err instanceof Error ? err.message : 'Screen scan failed', 'error');
    }
  };

  const copyResult = async () => {
    const txt = resultText().trim();
    if (!txt) return;
    await navigator.clipboard.writeText(txt);
    props.onNotify('Text copied to clipboard', 'success');
  };

  return (
    <Show
      when={activeView() === 'scanner'}
      fallback={
        <OcrBenchmarkView
          onBackToOcr={() => setActiveView('scanner')}
          onNotify={props.onNotify}
        />
      }
    >
      <div class="flex flex-col gap-3 p-3">
        {/* Action Bar */}
        <div class="flex items-center gap-1.5">
          <div class="grid flex-1 grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={pasteFromClipboard}
              class="cursor-pointer rounded-md border border-white/10 bg-[#111827] px-2 py-2 text-[11px] font-medium text-slate-200 hover:border-[#f472b6]/50 hover:text-[#f472b6]"
            >
              Paste Image
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.click()}
              class="cursor-pointer rounded-md border border-white/10 bg-[#111827] px-2 py-2 text-[11px] font-medium text-slate-200 hover:border-[#f472b6]/50 hover:text-[#f472b6]"
            >
              Upload Image
            </button>
            <button
              type="button"
              onClick={startScreenScan}
              class="cursor-pointer rounded-md border border-[#f472b6]/40 bg-[#f472b6]/15 px-2 py-2 text-[11px] font-semibold text-[#f472b6] hover:bg-[#f472b6]/25"
            >
              Scan Screen
            </button>
          </div>

          <div class="group relative shrink-0">
            <button
              type="button"
              aria-label="Mở trang Benchmark OCR"
              onClick={() => setActiveView('benchmark')}
              class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-[#111827] text-xs font-bold text-slate-300 hover:border-[#f472b6]/60 hover:text-[#f472b6]"
            >
              ?
            </button>
            <div class="pointer-events-none absolute top-full right-0 z-20 mt-1.5 w-48 rounded-md border border-white/15 bg-[#0f172a] px-2.5 py-1.5 text-[10px] leading-snug text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              Bấm để qua trang Benchmark các OCR model
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            class="hidden"
          />
        </div>

      {/* Processed Image Preview */}
      <Show
        when={originalPreviewUrl() || previewUrl() || loading()}
        fallback={
          <EmptyState
            message="Paste (Cmd+V), upload an image, or click Scan Screen to capture a text region."
            class="rounded-lg p-5 text-xs"
          />
        }
      >
        <div class="rounded-lg border border-white/10 bg-[#111827] p-2.5">
          <div class="mb-1.5 flex items-center justify-between text-[10px] text-slate-400">
            <span>{loading() ? 'Running WASM OCR in Web Worker...' : 'OCR Region'}</span>
            <Show when={confidence() !== null}>
              <span class="text-emerald-300">
                Confidence: {confidence()}%
                <Show when={timing()?.passUsed}>
                  {(p) => ` (Pass ${p()})`}
                </Show>
              </span>
            </Show>
          </div>
          <Show when={!loading() && timing()}>
            {(t) => (
              <div class="mb-1.5 space-y-0.5 text-[10px] text-slate-500">
                <div class="flex flex-wrap gap-x-2">
                  <span>Total: {t().totalMs}ms</span>
                  <span>•</span>
                  <span>Prep: {t().preprocessMs}ms</span>
                  <span>•</span>
                  <span>Init: {t().initMs}ms</span>
                  <span>•</span>
                  <span>OCR: {t().recognizeMs}ms</span>
                </div>
                <Show when={t().srcWidth}>
                  <div>
                    Input: {t().srcWidth}×{t().srcHeight} ({formatKb(t().srcBytes)})
                    <Show when={t().procWidth}>
                      {` → Proc: ${t().procWidth}×${t().procHeight} (${formatKb(t().procBytes)})`}
                    </Show>
                  </div>
                </Show>
              </div>
            )}
          </Show>
          <Show when={originalPreviewUrl() || previewUrl()}>
            <div class={previewUrl() ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-1 gap-2'}>
              <div class="flex flex-col gap-1">
                <span class="text-[10px] text-slate-500">Original (Input)</span>
                <div class="flex h-20 items-center justify-center overflow-hidden rounded border border-white/10 bg-white p-1">
                  <Show when={originalPreviewUrl()}>
                    {(src) => <img src={src()} alt="Original input" class="max-h-full object-contain" />}
                  </Show>
                </div>
              </div>
              <Show when={previewUrl()}>
                {(url) => (
                  <div class="flex flex-col gap-1">
                    <span class="text-[10px] text-slate-500">Processed (OCR)</span>
                    <div class="flex h-20 items-center justify-center overflow-hidden rounded border border-white/10 bg-white p-1">
                      <img src={url()} alt="Processed OCR" class="max-h-full object-contain" />
                    </div>
                  </div>
                )}
              </Show>
            </div>
          </Show>
        </div>
      </Show>

      {/* Extracted Text Output */}
      <Show when={resultText() || loading()}>
        <div class="rounded-lg border border-white/10 bg-[#111827] p-2.5">
          <div class="mb-1.5 flex items-center justify-between">
            <span class="text-[11px] font-medium text-slate-300">Extracted Text</span>
            <button
              type="button"
              disabled={!resultText().trim()}
              onClick={copyResult}
              class="cursor-pointer rounded border border-[#00f3ff]/40 bg-[#00f3ff]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#00f3ff] hover:bg-[#00f3ff]/25 disabled:opacity-40"
            >
              Copy
            </button>
          </div>
          <textarea
            rows={3}
            value={resultText()}
            onInput={(e) => setResultText(e.currentTarget.value)}
            placeholder={loading() ? 'Recognizing...' : 'No text detected'}
            class="w-full resize-none rounded-md border border-white/10 bg-[#0b0f19] p-2 font-mono text-xs text-slate-100 outline-none focus:border-[#00f3ff]/60"
          />
        </div>
      </Show>
    </div>
    </Show>
  );
}

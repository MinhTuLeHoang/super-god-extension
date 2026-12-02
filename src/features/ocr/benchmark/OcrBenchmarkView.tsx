import { For, Show, createMemo, createSignal, onCleanup, onMount } from 'solid-js';
import { createWorkerClient } from '@/platform/compute/worker-client';
import { getLocalAssetUrl } from '../assets';
import type { OcrWorkerRequest, OcrWorkerResponse } from '../ocr.worker';
import type { VieSvtrWorkerRequest, VieSvtrWorkerResponse } from '../viesvtr.worker';
import { runTesseractVie, terminateTesseractWorker } from './tesseractRunner';
import { computeCharAccuracy, countPatternMatches, isExactMatch } from './metrics';

export interface TestCase {
  id: string;
  file: string;
  category: string;
  groundTruth: string;
}

type ModelId = 'pp-ocrv6-tiny' | 'viesvtr-v7' | 'tesseract-vie';

interface ModelInfo {
  id: ModelId;
  label: string;
  note: string;
}

const MODELS: ModelInfo[] = [
  {
    id: 'pp-ocrv6-tiny',
    label: 'PP-OCRv6 Tiny',
    note: 'Model hiện tại (PaddleOCR ONNX/ORT)',
  },
  {
    id: 'viesvtr-v7',
    label: 'VieSVTR v7 (Hybrid)',
    note: 'Paddle Det + VieSVTR v7 ONNX (chuyên Việt-Anh)',
  },
  {
    id: 'tesseract-vie',
    label: 'Tesseract.js (vie)',
    note: 'Tesseract LSTM WASM + vie.traineddata local',
  },
];

interface CaseModelResult {
  text: string;
  confidence: number;
  timeMs: number;
  charAcc: number;
  exact: boolean;
  error?: string;
}

type ResultsMap = Record<string, Partial<Record<ModelId, CaseModelResult>>>;

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read blob'));
    reader.readAsDataURL(blob);
  });
}

export function OcrBenchmarkView(props: {
  onBackToOcr: () => void;
  onNotify: (msg: string, type?: 'info' | 'success' | 'error') => void;
}) {
  const [suite, setSuite] = createSignal<TestCase[]>([]);
  const [selectedModels, setSelectedModels] = createSignal<ModelId[]>([
    'pp-ocrv6-tiny',
    'viesvtr-v7',
    'tesseract-vie',
  ]);
  const [results, setResults] = createSignal<ResultsMap>({});
  const [running, setRunning] = createSignal(false);
  const [progressText, setProgressText] = createSignal('');
  const [filterMode, setFilterMode] = createSignal<'all' | 'vi' | 'en' | 'mismatch'>('all');

  let abortRun = false;
  let reqIdCounter = 1;

  const paddleWorker = createWorkerClient<OcrWorkerRequest, OcrWorkerResponse>(
    () => new Worker(new URL('../ocr.worker.ts', import.meta.url), { type: 'module' }),
    0,
  );
  const vieSvtrWorker = createWorkerClient<VieSvtrWorkerRequest, VieSvtrWorkerResponse>(
    () => new Worker(new URL('../viesvtr.worker.ts', import.meta.url), { type: 'module' }),
    0,
  );

  onMount(async () => {
    try {
      const res = await fetch(getLocalAssetUrl('ocr-benchmark/suite.json'));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as TestCase[];
      setSuite(data);
    } catch (err) {
      props.onNotify(
        err instanceof Error ? `Không tải được test suite: ${err.message}` : 'Lỗi tải test suite',
        'error',
      );
    }
  });

  onCleanup(() => {
    abortRun = true;
    paddleWorker.dispose();
    vieSvtrWorker.dispose();
    void terminateTesseractWorker();
  });

  const toggleModel = (id: ModelId) => {
    if (running()) return;
    setSelectedModels((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((m) => m !== id) : prev) : [...prev, id],
    );
  };

  const runSingleModelOnImage = async (
    modelId: ModelId,
    dataUrl: string,
  ): Promise<{ text: string; confidence: number; timeMs: number }> => {
    const id = ++reqIdCounter;
    if (modelId === 'pp-ocrv6-tiny') {
      const res = await paddleWorker.run({
        id,
        imageDataUrl: dataUrl,
        ortWasmPath: getLocalAssetUrl('ort/'),
        paddleModelBaseUrl: getLocalAssetUrl('paddle/'),
      });
      if (res.error) throw new Error(res.error);
      return {
        text: res.text ?? '',
        confidence: res.confidence ?? 0,
        timeMs: res.timing?.totalMs ?? 0,
      };
    }

    if (modelId === 'viesvtr-v7') {
      const res = await vieSvtrWorker.run({
        id,
        imageDataUrl: dataUrl,
        ortWasmPath: getLocalAssetUrl('ort/'),
        paddleModelBaseUrl: getLocalAssetUrl('paddle/'),
        vieSvtrModelUrl: getLocalAssetUrl('viesvtr/viesvtr_v7.onnx'),
      });
      if (res.error) throw new Error(res.error);
      return {
        text: res.text ?? '',
        confidence: res.confidence ?? 0,
        timeMs: res.totalMs ?? 0,
      };
    }

    const res = await runTesseractVie(dataUrl);
    return {
      text: res.text,
      confidence: res.confidence,
      timeMs: res.totalMs,
    };
  };

  const runBenchmark = async () => {
    const cases = suite();
    const models = selectedModels();
    if (cases.length === 0 || models.length === 0) return;

    abortRun = false;
    setRunning(true);
    setResults({});

    try {
      // Preload image data URLs locally
      const dataUrls = new Map<string, string>();
      for (const tc of cases) {
        const res = await fetch(getLocalAssetUrl(`ocr-benchmark/${tc.file}`));
        const blob = await res.blob();
        dataUrls.set(tc.id, await blobToDataUrl(blob));
      }

      for (const modelId of models) {
        if (abortRun) break;
        const modelLabel = MODELS.find((m) => m.id === modelId)?.label ?? modelId;

        for (let i = 0; i < cases.length; i++) {
          if (abortRun) break;
          const tc = cases[i];
          setProgressText(`${modelLabel}: ${i + 1}/${cases.length} (${tc.id})`);

          try {
            const out = await runSingleModelOnImage(modelId, dataUrls.get(tc.id)!);
            const charAcc = computeCharAccuracy(tc.groundTruth, out.text);
            const exact = isExactMatch(tc.groundTruth, out.text);
            setResults((prev) => ({
              ...prev,
              [tc.id]: {
                ...prev[tc.id],
                [modelId]: {
                  text: out.text,
                  confidence: out.confidence,
                  timeMs: out.timeMs,
                  charAcc,
                  exact,
                },
              },
            }));
          } catch (err) {
            setResults((prev) => ({
              ...prev,
              [tc.id]: {
                ...prev[tc.id],
                [modelId]: {
                  text: '',
                  confidence: 0,
                  timeMs: 0,
                  charAcc: 0,
                  exact: false,
                  error: err instanceof Error ? err.message : 'Error',
                },
              },
            }));
          }
        }
      }

      if (!abortRun) {
        props.onNotify('Hoàn tất benchmark các OCR model', 'success');
      }
    } finally {
      setRunning(false);
      setProgressText('');
    }
  };

  const statsByModel = createMemo(() => {
    const cases = suite();
    const resMap = results();

    return selectedModels().map((modelId) => {
      const info = MODELS.find((m) => m.id === modelId)!;
      let count = 0;
      let exactCount = 0;
      let accSum = 0;
      let timeSum = 0;
      let uoExpected = 0;
      let uoMatched = 0;
      let dExpected = 0;
      let dMatched = 0;

      for (const tc of cases) {
        const r = resMap[tc.id]?.[modelId];
        if (!r) continue;
        count++;
        if (r.exact) exactCount++;
        accSum += r.charAcc;
        timeSum += r.timeMs;

        const uo = countPatternMatches(tc.groundTruth, r.text, /ươ|ƯƠ|ư|ơ|Ư|Ơ/g);
        uoExpected += uo.expectedCount;
        uoMatched += uo.matchedCount;

        const d = countPatternMatches(tc.groundTruth, r.text, /đ|Đ/g);
        dExpected += d.expectedCount;
        dMatched += d.matchedCount;
      }

      return {
        modelId,
        label: info.label,
        count,
        exactCount,
        exactPct: count > 0 ? Math.round((exactCount / count) * 100) : 0,
        avgCharAcc: count > 0 ? Math.round((accSum / count) * 10) / 10 : 0,
        uoPct: uoExpected > 0 ? Math.round((uoMatched / uoExpected) * 100) : null,
        dPct: dExpected > 0 ? Math.round((dMatched / dExpected) * 100) : null,
        avgMs: count > 0 ? Math.round(timeSum / count) : 0,
        totalMs: timeSum,
      };
    });
  });

  const filteredCases = createMemo(() => {
    const cases = suite();
    const mode = filterMode();
    const resMap = results();
    if (mode === 'vi') return cases.filter((c) => c.category.startsWith('vi-'));
    if (mode === 'en') return cases.filter((c) => c.category.startsWith('en-'));
    if (mode === 'mismatch') {
      return cases.filter((c) => {
        const entry = resMap[c.id];
        if (!entry) return false;
        return selectedModels().some((m) => entry[m] && !entry[m]!.exact);
      });
    }
    return cases;
  });

  return (
    <div class="flex flex-col gap-3 p-3 text-slate-100">
      {/* Top Bar */}
      <div class="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={props.onBackToOcr}
          class="cursor-pointer rounded-md border border-white/10 bg-[#111827] px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:border-[#f472b6]/50 hover:text-[#f472b6]"
        >
          ← Quay lại OCR
        </button>
        <span class="text-[11px] font-semibold text-[#f472b6]">
          OCR Benchmark (100% Local WASM)
        </span>
      </div>

      {/* Model Selection & Run */}
      <div class="rounded-lg border border-white/10 bg-[#111827] p-2.5">
        <div class="mb-2 text-[10px] font-medium tracking-wider text-slate-400 uppercase">
          Chọn Models ({suite().length} ảnh test)
        </div>
        <div class="flex flex-col gap-1.5">
          <For each={MODELS}>
            {(m) => (
              <label class="flex cursor-pointer items-center justify-between rounded border border-white/5 bg-[#0b0f19] px-2.5 py-1.5 text-[11px] hover:border-white/15">
                <div class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedModels().includes(m.id)}
                    onChange={() => toggleModel(m.id)}
                    disabled={running()}
                    class="accent-[#f472b6]"
                  />
                  <span class="font-medium text-slate-200">{m.label}</span>
                </div>
                <span class="text-[10px] text-slate-500">{m.note}</span>
              </label>
            )}
          </For>
        </div>

        <div class="mt-2.5 flex items-center gap-2">
          <Show
            when={!running()}
            fallback={
              <button
                type="button"
                onClick={() => {
                  abortRun = true;
                }}
                class="cursor-pointer rounded-md border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/25"
              >
                Dừng Benchmark
              </button>
            }
          >
            <button
              type="button"
              onClick={runBenchmark}
              disabled={suite().length === 0}
              class="cursor-pointer rounded-md border border-[#f472b6]/40 bg-[#f472b6]/15 px-3 py-1.5 text-[11px] font-semibold text-[#f472b6] hover:bg-[#f472b6]/25 disabled:opacity-40"
            >
              Chạy Benchmark ({suite().length} cases)
            </button>
          </Show>
          <Show when={progressText()}>
            <span class="truncate text-[10px] text-amber-300">{progressText()}</span>
          </Show>
        </div>
      </div>

      {/* Summary Statistics */}
      <Show when={statsByModel().some((s) => s.count > 0)}>
        <div class="rounded-lg border border-white/10 bg-[#111827] p-2.5">
          <div class="mb-2 text-[10px] font-medium tracking-wider text-slate-400 uppercase">
            Thống kê tổng hợp
          </div>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-[10px]">
              <thead>
                <tr class="border-b border-white/10 text-slate-400">
                  <th class="py-1 pr-2">Model</th>
                  <th class="px-1.5 py-1 text-right">Exact</th>
                  <th class="px-1.5 py-1 text-right">Char Acc</th>
                  <th class="px-1.5 py-1 text-right">ươ/ư/ơ</th>
                  <th class="px-1.5 py-1 text-right">đ/Đ</th>
                  <th class="py-1 pl-1.5 text-right">Avg ms</th>
                </tr>
              </thead>
              <tbody>
                <For each={statsByModel()}>
                  {(s) => (
                    <tr class="border-b border-white/5 last:border-0">
                      <td class="py-1.5 pr-2 font-medium text-slate-200">{s.label}</td>
                      <td class="px-1.5 py-1.5 text-right text-emerald-300">
                        {s.exactCount}/{s.count} ({s.exactPct}%)
                      </td>
                      <td class="px-1.5 py-1.5 text-right font-semibold text-cyan-300">
                        {s.avgCharAcc}%
                      </td>
                      <td class="px-1.5 py-1.5 text-right text-amber-300">
                        {s.uoPct !== null ? `${s.uoPct}%` : '-'}
                      </td>
                      <td class="px-1.5 py-1.5 text-right text-amber-300">
                        {s.dPct !== null ? `${s.dPct}%` : '-'}
                      </td>
                      <td class="py-1.5 pl-1.5 text-right text-slate-400">{s.avgMs} ms</td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>
        </div>
      </Show>

      {/* Filter & Case Details */}
      <div class="rounded-lg border border-white/10 bg-[#111827] p-2.5">
        <div class="mb-2 flex items-center justify-between">
          <span class="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
            Chi tiết Test Suite ({filteredCases().length})
          </span>
          <div class="flex gap-1 text-[10px]">
            {(['all', 'vi', 'en', 'mismatch'] as const).map((m) => (
              <button
                type="button"
                onClick={() => setFilterMode(m)}
                class={`cursor-pointer rounded px-1.5 py-0.5 ${
                  filterMode() === m
                    ? 'bg-[#f472b6]/20 text-[#f472b6]'
                    : 'bg-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                {m === 'all' ? 'Tất cả' : m === 'vi' ? 'Tiếng Việt' : m === 'en' ? 'Tiếng Anh' : 'Lệch kết quả'}
              </button>
            ))}
          </div>
        </div>

        <div class="flex max-h-80 flex-col gap-2 overflow-y-auto pr-1">
          <For each={filteredCases()}>
            {(tc) => {
              const caseRes = () => results()[tc.id];
              return (
                <div class="rounded border border-white/10 bg-[#0b0f19] p-2 text-[10px]">
                  <div class="mb-1.5 flex items-start gap-2">
                    <img
                      src={getLocalAssetUrl(`ocr-benchmark/${tc.file}`)}
                      alt={tc.id}
                      class="h-10 max-w-28 shrink-0 rounded border border-white/10 bg-white object-contain"
                    />
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center justify-between text-slate-400">
                        <span class="font-semibold text-slate-200">{tc.id}</span>
                        <span class="rounded bg-white/5 px-1 py-0.5 text-[9px]">{tc.category}</span>
                      </div>
                      <div class="mt-0.5 break-words text-emerald-300">
                        <span class="text-slate-500">GT: </span>
                        {tc.groundTruth}
                      </div>
                    </div>
                  </div>

                  <Show when={caseRes()}>
                    {(entry) => (
                      <div class="space-y-1 border-t border-white/5 pt-1.5">
                        <For each={selectedModels()}>
                          {(modelId) => {
                            const r = () => entry()[modelId];
                            return (
                              <Show when={r()}>
                                {(res) => (
                                  <div class="flex items-start justify-between gap-2">
                                    <div class="min-w-0 flex-1 break-words">
                                      <span class="font-medium text-slate-400">
                                        {MODELS.find((m) => m.id === modelId)?.label}:{' '}
                                      </span>
                                      <Show
                                        when={!res().error}
                                        fallback={<span class="text-rose-400">{res().error}</span>}
                                      >
                                        <span
                                          class={
                                            res().exact
                                              ? 'text-emerald-300'
                                              : res().charAcc >= 75
                                                ? 'text-amber-200'
                                                : 'text-rose-300'
                                          }
                                        >
                                          {res().text || '(trống)'}
                                        </span>
                                      </Show>
                                    </div>
                                    <span class="shrink-0 text-[9px] text-slate-400">
                                      {res().charAcc}% · {res().timeMs}ms
                                    </span>
                                  </div>
                                )}
                              </Show>
                            );
                          }}
                        </For>
                      </div>
                    )}
                  </Show>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </div>
  );
}

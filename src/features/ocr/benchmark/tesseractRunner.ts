import { OEM, createWorker } from 'tesseract.js';
import type { Worker } from 'tesseract.js';
import { getLocalAssetUrl } from '../assets';

export interface TesseractResult {
  text: string;
  confidence: number;
  totalMs: number;
}

let workerPromise: Promise<Worker> | null = null;

async function getTesseractWorker(): Promise<Worker> {
  if (!workerPromise) {
    workerPromise = createWorker('vie', OEM.LSTM_ONLY, {
      workerPath: getLocalAssetUrl('tesseract/worker.min.js'),
      corePath: getLocalAssetUrl('tesseract'),
      langPath: getLocalAssetUrl('tessdata'),
      workerBlobURL: false,
      gzip: true,
    }).catch((err) => {
      workerPromise = null;
      throw err;
    });
  }
  return workerPromise;
}

export async function runTesseractVie(imageDataUrl: string): Promise<TesseractResult> {
  const start = performance.now();
  const worker = await getTesseractWorker();
  const res = await worker.recognize(imageDataUrl);
  return {
    text: (res.data.text ?? '').trim(),
    confidence: Math.round(res.data.confidence ?? 0),
    totalMs: Math.round(performance.now() - start),
  };
}

export async function terminateTesseractWorker(): Promise<void> {
  if (!workerPromise) return;
  const p = workerPromise;
  workerPromise = null;
  try {
    const w = await p;
    await w.terminate();
  } catch {
    // ignore cleanup errors
  }
}

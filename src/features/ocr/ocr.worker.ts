import { PSM, createWorker, type Worker as TesseractWorker } from 'tesseract.js';

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
  dpr: number;
}

export interface OcrTiming {
  preprocessMs: number;
  initMs: number;
  recognizeMs: number;
  totalMs: number;
  srcWidth?: number;
  srcHeight?: number;
  srcBytes?: number;
  procWidth?: number;
  procHeight?: number;
  procBytes?: number;
}

export interface OcrWorkerRequest {
  id: number;
  warmupOnly?: boolean;
  imageDataUrl?: string;
  cropRect?: CropRect;
  singleLine?: boolean;
  enhanceContrast?: boolean;
  workerPath: string;
  corePath: string;
}

export interface OcrWorkerResponse {
  id: number;
  text?: string;
  confidence?: number;
  previewDataUrl?: string;
  timing?: OcrTiming;
  error?: string;
}

let tessWorkerPromise: Promise<TesseractWorker> | null = null;

async function getTessWorker(workerPath: string, corePath: string): Promise<TesseractWorker> {
  if (!tessWorkerPromise) {
    tessWorkerPromise = createWorker('eng', 1, {
      workerPath,
      corePath,
      langPath: 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_fast',
      workerBlobURL: false,
    }).catch((err) => {
      tessWorkerPromise = null;
      throw err;
    });
  }
  return tessWorkerPromise;
}

/**
 * O(W * H) sliding-window maximum using a monotonic deque.
 * Normalizes local contrast to recover dark text behind semi-transparent overlays.
 */
function applyAdaptiveLocalContrast(imgData: ImageData): void {
  const { width: w, height: h, data } = imgData;
  const n = w * h;
  const lum = new Uint8Array(n);

  for (let i = 0; i < n; i++) {
    const p = i * 4;
    lum[i] = (77 * data[p] + 150 * data[p + 1] + 29 * data[p + 2]) >> 8;
  }

  const radius = Math.max(8, Math.min(24, Math.round(Math.min(w, h) * 0.2)));
  const horizMax = new Uint8Array(n);
  const localBg = new Uint8Array(n);
  const deque = new Int32Array(Math.max(w, h));

  // Horizontal sliding max
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let head = 0;
    let tail = 0;
    for (let x = 0; x < w + radius; x++) {
      if (x < w) {
        const val = lum[row + x];
        while (tail > head && lum[row + deque[tail - 1]] <= val) tail--;
        deque[tail++] = x;
      }
      const outIdx = x - radius;
      if (outIdx >= 0) {
        if (deque[head] < outIdx - radius) head++;
        horizMax[row + outIdx] = lum[row + deque[head]];
      }
    }
  }

  // Vertical sliding max
  for (let x = 0; x < w; x++) {
    let head = 0;
    let tail = 0;
    for (let y = 0; y < h + radius; y++) {
      if (y < h) {
        const val = horizMax[y * w + x];
        while (tail > head && horizMax[deque[tail - 1] * w + x] <= val) tail--;
        deque[tail++] = y;
      }
      const outIdx = y - radius;
      if (outIdx >= 0) {
        if (deque[head] < outIdx - radius) head++;
        localBg[outIdx * w + x] = horizMax[deque[head] * w + x];
      }
    }
  }

  for (let i = 0; i < n; i++) {
    const bg = localBg[i] > 30 ? localBg[i] : 30;
    const ratio = lum[i] / bg;
    const stretched = Math.max(0, Math.min(255, Math.round((ratio - 0.62) * 3.8 * 255 + 128)));
    const p = i * 4;
    data[p] = stretched;
    data[p + 1] = stretched;
    data[p + 2] = stretched;
    data[p + 3] = 255;
  }
}

interface PreprocessResult {
  blob: Blob;
  srcWidth: number;
  srcHeight: number;
  srcBytes: number;
  procWidth: number;
  procHeight: number;
}

async function preprocessImage(
  imageDataUrl: string,
  cropRect: CropRect | undefined,
  enhanceContrast: boolean,
): Promise<PreprocessResult> {
  const response = await fetch(imageDataUrl);
  const srcBlob = await response.blob();
  const bitmap = await createImageBitmap(srcBlob);
  const srcWidth = bitmap.width;
  const srcHeight = bitmap.height;
  const srcBytes = srcBlob.size;

  const sx = cropRect ? Math.max(0, Math.round(cropRect.x * cropRect.dpr)) : 0;
  const sy = cropRect ? Math.max(0, Math.round(cropRect.y * cropRect.dpr)) : 0;
  const sw = cropRect
    ? Math.min(bitmap.width - sx, Math.max(1, Math.round(cropRect.width * cropRect.dpr)))
    : bitmap.width;
  const sh = cropRect
    ? Math.min(bitmap.height - sy, Math.max(1, Math.round(cropRect.height * cropRect.dpr)))
    : bitmap.height;

  const targetScale = sh < 60 ? 3 : sh < 120 ? 2 : 1;
  const pad = 12;
  const maxW = 1200;
  const maxH = 900;
  const ratio = Math.min(1, maxW / (sw * targetScale), maxH / (sh * targetScale));
  const innerW = Math.max(1, Math.round(sw * targetScale * ratio));
  const innerH = Math.max(1, Math.round(sh * targetScale * ratio));
  const dstW = innerW + pad * 2;
  const dstH = innerH + pad * 2;

  const canvas = new OffscreenCanvas(dstW, dstH);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    bitmap.close();
    throw new Error('OffscreenCanvas 2D context unavailable');
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, dstW, dstH);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, sx, sy, sw, sh, pad, pad, innerW, innerH);
  bitmap.close();

  if (enhanceContrast) {
    const imgData = ctx.getImageData(0, 0, dstW, dstH);
    applyAdaptiveLocalContrast(imgData);
    ctx.putImageData(imgData, 0, 0);
  }

  const blob = await canvas.convertToBlob({ type: 'image/png' });
  return { blob, srcWidth, srcHeight, srcBytes, procWidth: dstW, procHeight: dstH };
}

self.addEventListener('message', async (event: MessageEvent<OcrWorkerRequest>) => {
  const {
    id,
    warmupOnly,
    imageDataUrl,
    cropRect,
    singleLine = true,
    enhanceContrast = true,
    workerPath,
    corePath,
  } = event.data;

  const totalStart = performance.now();

  try {
    if (warmupOnly) {
      const initStart = performance.now();
      await getTessWorker(workerPath, corePath);
      const initMs = Math.round(performance.now() - initStart);
      self.postMessage({
        id,
        timing: { preprocessMs: 0, initMs, recognizeMs: 0, totalMs: initMs },
      } satisfies OcrWorkerResponse);
      return;
    }

    if (!imageDataUrl) {
      throw new Error('Missing image data');
    }

    const prepStart = performance.now();
    const prep = await preprocessImage(imageDataUrl, cropRect, enhanceContrast);
    const preprocessMs = Math.round(performance.now() - prepStart);

    const initStart = performance.now();
    const worker = await getTessWorker(workerPath, corePath);
    const initMs = Math.round(performance.now() - initStart);

    const recStart = performance.now();
    await worker.setParameters({
      tessedit_pageseg_mode: singleLine ? PSM.SINGLE_LINE : PSM.SINGLE_BLOCK,
    });
    const result = await worker.recognize(prep.blob);
    const recognizeMs = Math.round(performance.now() - recStart);

    const cleaned = result.data.text.trim();

    const buffer = await prep.blob.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const previewDataUrl = `data:image/png;base64,${btoa(binary)}`;
    const totalMs = Math.round(performance.now() - totalStart);

    const res: OcrWorkerResponse = {
      id,
      text: cleaned,
      confidence: Math.round(result.data.confidence),
      previewDataUrl,
      timing: {
        preprocessMs,
        initMs,
        recognizeMs,
        totalMs,
        srcWidth: prep.srcWidth,
        srcHeight: prep.srcHeight,
        srcBytes: prep.srcBytes,
        procWidth: prep.procWidth,
        procHeight: prep.procHeight,
        procBytes: prep.blob.size,
      },
    };
    self.postMessage(res);
  } catch (err) {
    const res: OcrWorkerResponse = {
      id,
      error: err instanceof Error ? err.message : 'OCR failed',
    };
    self.postMessage(res);
  }
});

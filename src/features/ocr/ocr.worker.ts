import * as ort from 'onnxruntime-web';
import { PaddleOcrService } from 'ppu-paddle-ocr/web';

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
  passUsed?: number;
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
  ortWasmPath: string;
  paddleModelBaseUrl: string;
}

export interface OcrWorkerResponse {
  id: number;
  text?: string;
  confidence?: number;
  originalDataUrl?: string;
  previewDataUrl?: string;
  timing?: OcrTiming;
  error?: string;
}

interface PassOptions {
  maxW: number;
  maxH: number;
  targetTextH: number;
  denoise: boolean;
  minDiff: number;
  ratioMid: number;
  gain: number;
  despeckle: boolean;
  minArea: number;
  bold: boolean;
}

let paddleServicePromise: Promise<PaddleOcrService> | null = null;

async function getPaddleService(
  ortWasmPath: string,
  paddleModelBaseUrl: string,
): Promise<PaddleOcrService> {
  if (!paddleServicePromise) {
    paddleServicePromise = (async () => {
      ort.env.wasm.wasmPaths = ortWasmPath;
      ort.env.wasm.numThreads = 1;
      const service = new PaddleOcrService({
        model: {
          detection: `${paddleModelBaseUrl}PP-OCRv6_tiny_det.ort`,
          recognition: `${paddleModelBaseUrl}PP-OCRv6_tiny_rec.ort`,
          charactersDictionary: `${paddleModelBaseUrl}ppocrv6_tiny_dict.txt`,
        },
        session: {
          executionProviders: ['wasm'],
          graphOptimizationLevel: 'all',
        },
      });
      await service.initialize();
      return service;
    })().catch((err) => {
      paddleServicePromise = null;
      throw err;
    });
  }
  return paddleServicePromise;
}

function median3x3(lum: Uint8Array, w: number, h: number): Uint8Array {
  const out = new Uint8Array(lum);
  const win = new Uint8Array(9);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let k = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const row = (y + dy) * w;
        for (let dx = -1; dx <= 1; dx++) {
          win[k++] = lum[row + x + dx];
        }
      }
      win.sort();
      out[y * w + x] = win[4];
    }
  }
  return out;
}

function despeckle3x3(arr: Uint8Array, w: number, h: number, thresh: number, minNeighbors: number): Uint8Array {
  const out = new Uint8Array(arr);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      if (arr[y * w + x] < thresh) {
        let cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (arr[(y + dy) * w + (x + dx)] < thresh) cnt++;
          }
        }
        if (cnt < minNeighbors) out[y * w + x] = 255;
      }
    }
  }
  return out;
}

function removeSmallComponents(arr: Uint8Array, w: number, h: number, thresh: number, minArea: number): Uint8Array {
  const n = w * h;
  const visited = new Uint8Array(n);
  const out = new Uint8Array(arr);
  const stack = new Int32Array(n);
  const comp = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    if (arr[i] < thresh && !visited[i]) {
      let sp = 0;
      let cp = 0;
      stack[sp++] = i;
      visited[i] = 1;

      while (sp > 0) {
        const idx = stack[--sp];
        comp[cp++] = idx;
        const cx = idx % w;
        const cy = (idx - cx) / w;
        for (let dy = -1; dy <= 1; dy++) {
          const ny = cy + dy;
          if (ny < 0 || ny >= h) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const nx = cx + dx;
            if (nx < 0 || nx >= w) continue;
            const nIdx = ny * w + nx;
            if (arr[nIdx] < thresh && !visited[nIdx]) {
              visited[nIdx] = 1;
              stack[sp++] = nIdx;
            }
          }
        }
      }

      if (cp < minArea) {
        for (let k = 0; k < cp; k++) out[comp[k]] = 255;
      }
    }
  }
  return out;
}

/**
 * Estimates actual text line height using horizontal stroke-edge density
 * with median noise-floor subtraction so background gradients/circles are ignored.
 */
function estimateTextHeight(bitmap: ImageBitmap, sx: number, sy: number, sw: number, sh: number): number {
  const probeScale = Math.min(1, 400 / Math.max(sw, sh));
  const pw = Math.max(1, Math.round(sw * probeScale));
  const ph = Math.max(1, Math.round(sh * probeScale));
  const canvas = new OffscreenCanvas(pw, ph);
  const ctx = canvas.getContext('2d');
  if (!ctx) return sh;
  ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, pw, ph);
  const data = ctx.getImageData(0, 0, pw, ph).data;
  const lum = new Uint8Array(pw * ph);
  for (let i = 0; i < pw * ph; i++) {
    const p = i * 4;
    lum[i] = (77 * data[p] + 150 * data[p + 1] + 29 * data[p + 2]) >> 8;
  }

  const clean = median3x3(lum, pw, ph);
  const rowEdges = new Int32Array(ph);
  let maxEdges = 0;
  for (let y = 0; y < ph; y++) {
    const row = y * pw;
    let edges = 0;
    for (let x = 1; x < pw; x++) {
      if (Math.abs(clean[row + x] - clean[row + x - 1]) > 10) edges++;
    }
    rowEdges[y] = edges;
    if (edges > maxEdges) maxEdges = edges;
  }

  const sorted = Array.from(rowEdges).sort((a, b) => a - b);
  const baseline = sorted[Math.floor(sorted.length / 2)] || 0;
  const maxAbove = maxEdges - baseline;
  if (maxAbove < 4) return sh;

  const thresh = Math.max(4, maxAbove * 0.4);
  let bestStart = -1;
  let bestEnd = -1;
  let curStart = -1;
  let curEnd = -1;

  for (let y = 0; y < ph; y++) {
    if (rowEdges[y] - baseline >= thresh) {
      if (curStart === -1) {
        curStart = y;
        curEnd = y;
      } else if (y - curEnd <= 3) {
        curEnd = y;
      } else {
        if (curEnd - curStart > bestEnd - bestStart) {
          bestStart = curStart;
          bestEnd = curEnd;
        }
        curStart = y;
        curEnd = y;
      }
    }
  }
  if (curStart !== -1 && curEnd - curStart > bestEnd - bestStart) {
    bestStart = curStart;
    bestEnd = curEnd;
  }

  if (bestStart === -1) return sh;
  const estH = Math.max(1, Math.round((bestEnd - bestStart + 1) / probeScale));
  return estH > sh * 0.65 ? sh : estH;
}

/**
 * O(W * H) directional sliding-window maximum (bidirectional ridge detector)
 * with optional denoising, despeckling, and horizontal divider/border cleanup.
 */
function processLuminance(
  lumInput: Uint8Array,
  w: number,
  h: number,
  opts: PassOptions,
): Uint8Array {
  const n = w * h;
  const lum = opts.denoise ? median3x3(lumInput, w, h) : lumInput;

  const r = Math.max(5, Math.min(9, Math.round(Math.min(w, h) * 0.03)));
  const bgArr = new Uint8Array(n);
  const leftMax = new Uint8Array(w);
  const rightMax = new Uint8Array(w);
  const dq = new Int32Array(Math.max(w, h));

  for (let y = 0; y < h; y++) {
    const row = y * w;
    let head = 0;
    let tail = 0;
    for (let x = 0; x < w; x++) {
      const val = lum[row + x];
      while (tail > head && lum[row + dq[tail - 1]] <= val) tail--;
      dq[tail++] = x;
      if (dq[head] < x - r) head++;
      leftMax[x] = lum[row + dq[head]];
    }
    head = 0;
    tail = 0;
    for (let x = w - 1; x >= 0; x--) {
      const val = lum[row + x];
      while (tail > head && lum[row + dq[tail - 1]] <= val) tail--;
      dq[tail++] = x;
      if (dq[head] > x + r) head++;
      rightMax[x] = lum[row + dq[head]];
    }
    for (let x = 0; x < w; x++) {
      bgArr[row + x] = leftMax[x] < rightMax[x] ? leftMax[x] : rightMax[x];
    }
  }

  const topMax = new Uint8Array(h);
  const botMax = new Uint8Array(h);
  for (let x = 0; x < w; x++) {
    let head = 0;
    let tail = 0;
    for (let y = 0; y < h; y++) {
      const val = lum[y * w + x];
      while (tail > head && lum[dq[tail - 1] * w + x] <= val) tail--;
      dq[tail++] = y;
      if (dq[head] < y - r) head++;
      topMax[y] = lum[dq[head] * w + x];
    }
    head = 0;
    tail = 0;
    for (let y = h - 1; y >= 0; y--) {
      const val = lum[y * w + x];
      while (tail > head && lum[dq[tail - 1] * w + x] <= val) tail--;
      dq[tail++] = y;
      if (dq[head] > y + r) head++;
      botMax[y] = lum[dq[head] * w + x];
    }
    for (let y = 0; y < h; y++) {
      const bgV = topMax[y] < botMax[y] ? topMax[y] : botMax[y];
      const idx = y * w + x;
      if (bgV > bgArr[idx]) bgArr[idx] = bgV;
    }
  }

  let vals: Uint8Array = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const bg = bgArr[i] > 30 ? bgArr[i] : 30;
    const diff = bg - lum[i];
    if (diff < opts.minDiff) {
      vals[i] = 255;
    } else {
      const ratio = lum[i] / bg;
      vals[i] = Math.max(0, Math.min(255, Math.round((ratio - opts.ratioMid) * opts.gain * 255 + 128)));
    }
  }

  if (opts.despeckle) {
    // Despeckle before bolding so 1px noise does not dilate into 2x2 blocks
    vals = despeckle3x3(vals, w, h, 190, 4);
  }

  let bold: Uint8Array;
  if (opts.bold) {
    bold = new Uint8Array(n);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      const nextRow = y < h - 1 ? (y + 1) * w : row;
      for (let x = 0; x < w; x++) {
        const nx = x < w - 1 ? x + 1 : x;
        bold[row + x] = Math.min(vals[row + x], vals[row + nx], vals[nextRow + x], vals[nextRow + nx]);
      }
    }
  } else {
    bold = vals;
  }

  if (opts.despeckle) {
    bold = removeSmallComponents(bold, w, h, 190, opts.minArea);
  }

  // Erase long horizontal divider lines
  const minLineRun = Math.max(50, Math.round(w * 0.18));
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let x = 0;
    while (x < w) {
      if (bold[row + x] < 200) {
        const x0 = x;
        while (x < w && bold[row + x] < 200) x++;
        if (x - x0 >= minLineRun) {
          for (let kx = x0; kx < x; kx++) bold[row + kx] = 255;
        }
      } else {
        x++;
      }
    }
  }

  // Clear isolated border noise separated by white gap (skipping outer padding=16)
  const pad = 16;
  const rowHasInk = new Uint8Array(h);
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      if (bold[row + x] < 200) {
        rowHasInk[y] = 1;
        break;
      }
    }
  }
  const edgeLimitY = Math.min(Math.floor(h / 2), pad + Math.min(40, Math.round((h - 2 * pad) * 0.22)));
  for (let y = pad, gap = 0, seenInk = false; y < edgeLimitY; y++) {
    if (rowHasInk[y]) {
      seenInk = true;
      gap = 0;
    } else if (seenInk) {
      gap++;
      if (gap >= 3) {
        bold.fill(255, 0, (y + 1) * w);
        break;
      }
    }
  }
  for (let y = h - 1 - pad, gap = 0, seenInk = false; y >= Math.max(pad, h - edgeLimitY); y--) {
    if (rowHasInk[y]) {
      seenInk = true;
      gap = 0;
    } else if (seenInk) {
      gap++;
      if (gap >= 3) {
        bold.fill(255, y * w, h * w);
        break;
      }
    }
  }

  // Clear thin vertical edge artifacts in outer 4% only if separated by >= 12px white gap
  const colHasInk = new Uint8Array(w);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      if (bold[y * w + x] < 200) {
        colHasInk[x] = 1;
        break;
      }
    }
  }
  const edgeLimitX = Math.min(Math.floor(w / 2), pad + Math.min(24, Math.round((w - 2 * pad) * 0.04)));
  for (let x = pad, gap = 0, seenInk = false; x < edgeLimitX; x++) {
    if (colHasInk[x]) {
      seenInk = true;
      gap = 0;
    } else if (seenInk) {
      gap++;
      if (gap >= 12) {
        for (let y = 0; y < h; y++) bold.fill(255, y * w, y * w + x + 1);
        break;
      }
    }
  }
  for (let x = w - 1 - pad, gap = 0, seenInk = false; x >= Math.max(pad, w - edgeLimitX); x--) {
    if (colHasInk[x]) {
      seenInk = true;
      gap = 0;
    } else if (seenInk) {
      gap++;
      if (gap >= 12) {
        for (let y = 0; y < h; y++) bold.fill(255, y * w + x, (y + 1) * w);
        break;
      }
    }
  }

  return bold;
}

async function cropRegionBlob(bitmap: ImageBitmap, cropRect: CropRect): Promise<Blob> {
  const sx = Math.max(0, Math.round(cropRect.x * cropRect.dpr));
  const sy = Math.max(0, Math.round(cropRect.y * cropRect.dpr));
  const sw = Math.min(bitmap.width - sx, Math.max(1, Math.round(cropRect.width * cropRect.dpr)));
  const sh = Math.min(bitmap.height - sy, Math.max(1, Math.round(cropRect.height * cropRect.dpr)));
  const canvas = new OffscreenCanvas(sw, sh);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('OffscreenCanvas 2D context unavailable');
  ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, sw, sh);
  return canvas.convertToBlob({ type: 'image/png' });
}

async function preparePassBlob(
  bitmap: ImageBitmap,
  cropRect: CropRect | undefined,
  enhanceContrast: boolean,
  opts: PassOptions,
  needOriginalCropped: boolean,
): Promise<{ blob: Blob; originalCroppedBlob?: Blob; width: number; height: number }> {
  const sx = cropRect ? Math.max(0, Math.round(cropRect.x * cropRect.dpr)) : 0;
  const sy = cropRect ? Math.max(0, Math.round(cropRect.y * cropRect.dpr)) : 0;
  const sw = cropRect
    ? Math.min(bitmap.width - sx, Math.max(1, Math.round(cropRect.width * cropRect.dpr)))
    : bitmap.width;
  const sh = cropRect
    ? Math.min(bitmap.height - sy, Math.max(1, Math.round(cropRect.height * cropRect.dpr)))
    : bitmap.height;

  const estTextH = estimateTextHeight(bitmap, sx, sy, sw, sh);
  const fallbackScale = sh < 100 ? 3 : sh < 260 ? 2 : 1;
  const rawScale = estTextH < sh * 0.65 ? opts.targetTextH / Math.max(12, estTextH) : fallbackScale;
  const targetScale = Math.max(0.25, Math.min(3.5, rawScale));
  const pad = 16;
  const ratio = Math.min(opts.maxW / (sw * targetScale), opts.maxH / (sh * targetScale), 1);
  const innerW = Math.max(1, Math.round(sw * targetScale * ratio));
  const innerH = Math.max(1, Math.round(sh * targetScale * ratio));
  const dstW = innerW + pad * 2;
  const dstH = innerH + pad * 2;

  const innerCanvas = new OffscreenCanvas(innerW, innerH);
  const innerCtx = innerCanvas.getContext('2d');
  if (!innerCtx) throw new Error('OffscreenCanvas 2D context unavailable');
  innerCtx.imageSmoothingEnabled = true;
  innerCtx.imageSmoothingQuality = 'high';
  innerCtx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, innerW, innerH);

  const originalCroppedBlob = needOriginalCropped
    ? await innerCanvas.convertToBlob({ type: 'image/png' })
    : undefined;

  const outCanvas = new OffscreenCanvas(dstW, dstH);
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) throw new Error('OffscreenCanvas 2D context unavailable');
  outCtx.fillStyle = '#ffffff';
  outCtx.fillRect(0, 0, dstW, dstH);
  outCtx.drawImage(innerCanvas, pad, pad);

  if (enhanceContrast) {
    const innerData = innerCtx.getImageData(0, 0, innerW, innerH).data;
    const innerLum = new Uint8Array(innerW * innerH);
    for (let i = 0; i < innerW * innerH; i++) {
      const p = i * 4;
      innerLum[i] = (77 * innerData[p] + 150 * innerData[p + 1] + 29 * innerData[p + 2]) >> 8;
    }

    // Auto-detect dark mode on inner image before embedding into white padding
    const samples: number[] = [];
    const step = Math.max(1, Math.floor(innerW / 20));
    const topRow = Math.min(2, innerH - 1) * innerW;
    const botRow = Math.max(0, innerH - 3) * innerW;
    for (let x = 0; x < innerW; x += step) {
      samples.push(innerLum[topRow + x], innerLum[botRow + x]);
    }
    samples.sort((a, b) => a - b);
    const isDarkMode = samples.length > 0 && samples[Math.floor(samples.length / 2)] < 110;

    const paddedLum = new Uint8Array(dstW * dstH).fill(255);
    for (let y = 0; y < innerH; y++) {
      const srcRow = y * innerW;
      const dstRow = (y + pad) * dstW + pad;
      for (let x = 0; x < innerW; x++) {
        const v = innerLum[srcRow + x];
        paddedLum[dstRow + x] = isDarkMode ? 255 - v : v;
      }
    }

    const processed = processLuminance(paddedLum, dstW, dstH, opts);
    const outImg = outCtx.getImageData(0, 0, dstW, dstH);
    for (let i = 0; i < dstW * dstH; i++) {
      const v = processed[i];
      const p = i * 4;
      outImg.data[p] = v;
      outImg.data[p + 1] = v;
      outImg.data[p + 2] = v;
      outImg.data[p + 3] = 255;
    }
    outCtx.putImageData(outImg, 0, 0);
  }

  const blob = await outCanvas.convertToBlob({ type: 'image/png' });
  return { blob, originalCroppedBlob, width: dstW, height: dstH };
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `data:image/png;base64,${btoa(binary)}`;
}

const PASS2_OPTS: PassOptions = {
  maxW: 950,
  maxH: 450,
  targetTextH: 44,
  denoise: false,
  minDiff: 8,
  ratioMid: 0.9,
  gain: 10.0,
  despeckle: false,
  minArea: 0,
  bold: true,
};

self.addEventListener('message', async (event: MessageEvent<OcrWorkerRequest>) => {
  const { id, warmupOnly, imageDataUrl, cropRect, ortWasmPath, paddleModelBaseUrl } = event.data;

  const totalStart = performance.now();

  try {
    if (warmupOnly) {
      const initStart = performance.now();
      await getPaddleService(ortWasmPath, paddleModelBaseUrl);
      const initMs = Math.round(performance.now() - initStart);
      self.postMessage({
        id,
        timing: { preprocessMs: 0, initMs, recognizeMs: 0, totalMs: initMs },
      } satisfies OcrWorkerResponse);
      return;
    }

    if (!imageDataUrl) throw new Error('Missing image data');

    const response = await fetch(imageDataUrl);
    const srcBlob = await response.blob();
    const bitmap = await createImageBitmap(srcBlob);
    const srcWidth = bitmap.width;
    const srcHeight = bitmap.height;
    const srcBytes = srcBlob.size;

    let preprocessMs = 0;
    let initMs = 0;
    let recognizeMs = 0;
    let originalCroppedBlob: Blob | undefined;

    if (cropRect) {
      const cropStart = performance.now();
      originalCroppedBlob = await cropRegionBlob(bitmap, cropRect);
      preprocessMs += Math.round(performance.now() - cropStart);
    }

    const initStart = performance.now();
    const paddle = await getPaddleService(ortWasmPath, paddleModelBaseUrl);
    initMs += Math.round(performance.now() - initStart);

    const rawBlob = originalCroppedBlob ?? srcBlob;
    const recStart = performance.now();
    const rawRes = await paddle.recognize(await rawBlob.arrayBuffer(), { flatten: true });
    recognizeMs += Math.round(performance.now() - recStart);
    const rawText = (rawRes.text ?? '').trim();
    const rawConf = Math.round((rawRes.confidence ?? 0) * 100);

    let finalText = rawText;
    let finalConf = rawConf;
    let passUsed = 1;
    let pass2Prep: { blob: Blob; width: number; height: number } | undefined;

    if (rawConf < 85 || !rawText) {
      const prepStart = performance.now();
      const prep = await preparePassBlob(bitmap, cropRect, true, PASS2_OPTS, false);
      preprocessMs += Math.round(performance.now() - prepStart);
      pass2Prep = { blob: prep.blob, width: prep.width, height: prep.height };

      const rec2Start = performance.now();
      const procRes = await paddle.recognize(await prep.blob.arrayBuffer(), { flatten: true });
      recognizeMs += Math.round(performance.now() - rec2Start);
      const procText = (procRes.text ?? '').trim();
      const procConf = Math.round((procRes.confidence ?? 0) * 100);
      if (procText && (!finalText || procConf > finalConf)) {
        finalText = procText;
        finalConf = procConf;
        passUsed = 2;
      }
    }

    bitmap.close();
    const previewDataUrl = pass2Prep ? await blobToDataUrl(pass2Prep.blob) : undefined;
    const originalDataUrl = originalCroppedBlob
      ? await blobToDataUrl(originalCroppedBlob)
      : undefined;
    const totalMs = Math.round(performance.now() - totalStart);

    self.postMessage({
      id,
      text: finalText,
      confidence: finalConf,
      originalDataUrl,
      previewDataUrl,
      timing: {
        preprocessMs,
        initMs,
        recognizeMs,
        totalMs,
        passUsed,
        srcWidth,
        srcHeight,
        srcBytes,
        procWidth: pass2Prep?.width,
        procHeight: pass2Prep?.height,
        procBytes: pass2Prep?.blob.size,
      },
    } satisfies OcrWorkerResponse);
  } catch (err) {
    self.postMessage({
      id,
      error: err instanceof Error ? err.message : 'OCR failed',
    } satisfies OcrWorkerResponse);
  }
});

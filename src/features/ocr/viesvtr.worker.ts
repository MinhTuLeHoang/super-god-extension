import * as ort from 'onnxruntime-web';
import { PaddleOcrService } from 'ppu-paddle-ocr/web';
import type { Box } from 'ppu-paddle-ocr/web';
import { blobToDataUrl, cropRegionBlob } from './ocrUtils';
import type { CropRect, OcrTiming } from './ocrUtils';

export interface VieSvtrWorkerRequest {
  id: number;
  warmupOnly?: boolean;
  imageDataUrl?: string;
  cropRect?: CropRect;
  ortWasmPath: string;
  paddleModelBaseUrl: string;
  vieSvtrModelUrl: string;
}

export interface VieSvtrWorkerResponse {
  id: number;
  text?: string;
  confidence?: number;
  originalDataUrl?: string;
  totalMs?: number;
  timing?: OcrTiming;
  error?: string;
}

const VIETOCR_VOCAB =
  'aAàÀảẢãÃáÁạẠăĂằẰẳẲẵẴắẮặẶâÂầẦẩẨẫẪấẤậẬbBcCdDđĐeEèÈẻẺẽẼéÉẹẸêÊềỀểỂễỄếẾệỆ' +
  'fFgGhHiIìÌỉỈĩĨíÍịỊjJkKlLmMnNoOòÒỏỎõÕóÓọỌôÔồỒổỔỗỖốỐộỘơƠờỜởỞỡỠớỚợỢpPqQrR' +
  'sStTuUùÙủỦũŨúÚụỤưƯừỪửỬữỮứỨựỰvVwWxXyYỳỲỷỶỹỸýÝỵỴzZ0123456789' +
  '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~ ';

const HEIGHT = 64;
const W_STRIDE = 4;
const W_MIN = 32;
const W_MAX = 1600;
const BLANK_ID = 0;

interface Services {
  detector: PaddleOcrService;
  recognizer: ort.InferenceSession;
  inputName: string;
}

let servicesPromise: Promise<Services> | null = null;

async function getServices(
  ortWasmPath: string,
  paddleModelBaseUrl: string,
  vieSvtrModelUrl: string,
): Promise<Services> {
  if (!servicesPromise) {
    servicesPromise = (async () => {
      ort.env.wasm.wasmPaths = ortWasmPath;
      ort.env.wasm.numThreads = 1;

      const detector = new PaddleOcrService({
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
      await detector.initialize();

      const recognizer = await ort.InferenceSession.create(vieSvtrModelUrl, {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      });
      const inputName = recognizer.inputNames[0];
      return { detector, recognizer, inputName };
    })().catch((err) => {
      servicesPromise = null;
      throw err;
    });
  }
  return servicesPromise;
}

function targetWidth(w: number, h: number): number {
  const nw = Math.ceil((HEIGHT * w) / Math.max(1, h));
  const aligned = Math.ceil(nw / W_STRIDE) * W_STRIDE;
  return Math.max(W_MIN, Math.min(aligned, W_MAX));
}

function mergeLineBoxes(boxes: Box[]): Box[] {
  if (boxes.length <= 1) return boxes;
  const sorted = [...boxes].sort((a, b) => a.y - b.y || a.x - b.x);
  const lines: Box[][] = [];

  for (const box of sorted) {
    const cy = box.y + box.height / 2;
    const match = lines.find((line) => {
      const ref = line[0];
      const refCy = ref.y + ref.height / 2;
      return Math.abs(cy - refCy) < Math.max(ref.height, box.height) * 0.55;
    });
    if (match) {
      match.push(box);
    } else {
      lines.push([box]);
    }
  }

  return lines.map((line) => {
    const minX = Math.min(...line.map((b) => b.x));
    const minY = Math.min(...line.map((b) => b.y));
    const maxX = Math.max(...line.map((b) => b.x + b.width));
    const maxY = Math.max(...line.map((b) => b.y + b.height));
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
  });
}

function preprocessLine(
  bitmap: ImageBitmap,
  box: Box,
): ort.Tensor {
  const pad = 4;
  const sx = Math.max(0, Math.floor(box.x - pad));
  const sy = Math.max(0, Math.floor(box.y - pad));
  const ex = Math.min(bitmap.width, Math.ceil(box.x + box.width + pad));
  const ey = Math.min(bitmap.height, Math.ceil(box.y + box.height + pad));
  const sw = Math.max(1, ex - sx);
  const sh = Math.max(1, ey - sy);

  const tw = targetWidth(sw, sh);
  const canvas = new OffscreenCanvas(tw, HEIGHT);
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, tw, HEIGHT);

  const { data } = ctx.getImageData(0, 0, tw, HEIGHT);
  const planeSize = HEIGHT * tw;
  const floatData = new Float32Array(3 * planeSize);

  for (let i = 0; i < planeSize; i++) {
    const rgbaIdx = i * 4;
    floatData[i] = (data[rgbaIdx] / 255.0 - 0.5) / 0.5;
    floatData[planeSize + i] = (data[rgbaIdx + 1] / 255.0 - 0.5) / 0.5;
    floatData[2 * planeSize + i] = (data[rgbaIdx + 2] / 255.0 - 0.5) / 0.5;
  }

  return new ort.Tensor('float32', floatData, [1, 3, HEIGHT, tw]);
}

function decodeCtcGreedy(logits: Float32Array, dims: readonly number[]): { text: string; conf: number } {
  const timeSteps = dims.length === 3 ? dims[1] : dims[0];
  const numClasses = dims.length === 3 ? dims[2] : dims[1];

  let prevId = -1;
  let chars = '';
  let confSum = 0;
  let confCount = 0;

  for (let t = 0; t < timeSteps; t++) {
    const offset = t * numClasses;
    let maxVal = -Infinity;
    let maxId = 0;
    for (let c = 0; c < numClasses; c++) {
      const val = logits[offset + c];
      if (val > maxVal) {
        maxVal = val;
        maxId = c;
      }
    }

    if (maxId !== BLANK_ID) {
      let expSum = 0;
      for (let c = 0; c < numClasses; c++) {
        expSum += Math.exp(logits[offset + c] - maxVal);
      }
      confSum += 1 / expSum;
      confCount++;
    }

    if (maxId !== prevId && maxId !== BLANK_ID) {
      const ch = VIETOCR_VOCAB[maxId - 1];
      if (ch !== undefined) {
        chars += ch;
      }
    }
    prevId = maxId;
  }

  return {
    text: chars.trim(),
    conf: confCount > 0 ? confSum / confCount : 0,
  };
}

self.addEventListener('message', async (event: MessageEvent<VieSvtrWorkerRequest>) => {
  const { id, warmupOnly, imageDataUrl, cropRect, ortWasmPath, paddleModelBaseUrl, vieSvtrModelUrl } =
    event.data;
  const start = performance.now();

  try {
    const initStart = performance.now();
    const { detector, recognizer, inputName } = await getServices(
      ortWasmPath,
      paddleModelBaseUrl,
      vieSvtrModelUrl,
    );
    const initMs = Math.round(performance.now() - initStart);

    if (warmupOnly) {
      self.postMessage({
        id,
        totalMs: Math.round(performance.now() - start),
      } satisfies VieSvtrWorkerResponse);
      return;
    }

    if (!imageDataUrl) throw new Error('Missing image data');

    const res = await fetch(imageDataUrl);
    const srcBlob = await res.blob();
    const fullBitmap = await createImageBitmap(srcBlob);
    const srcWidth = fullBitmap.width;
    const srcHeight = fullBitmap.height;
    const srcBytes = srcBlob.size;

    let preprocessMs = 0;
    let originalCroppedBlob: Blob | undefined;
    let activeBlob = srcBlob;
    let activeBitmap = fullBitmap;

    if (cropRect) {
      const cropStart = performance.now();
      originalCroppedBlob = await cropRegionBlob(fullBitmap, cropRect);
      fullBitmap.close();
      activeBlob = originalCroppedBlob;
      activeBitmap = await createImageBitmap(originalCroppedBlob);
      preprocessMs = Math.round(performance.now() - cropStart);
    }

    const recStart = performance.now();
    const buf = await activeBlob.arrayBuffer();
    const detResult = await detector.detect(buf);
    const lineBoxes =
      detResult.boxes && detResult.boxes.length > 0
        ? mergeLineBoxes(detResult.boxes)
        : [{ x: 0, y: 0, width: activeBitmap.width, height: activeBitmap.height }];

    const lines: string[] = [];
    let confTotal = 0;

    for (const box of lineBoxes) {
      const tensor = preprocessLine(activeBitmap, box);
      const outputs = await recognizer.run({ [inputName]: tensor });
      const outTensor = outputs[recognizer.outputNames[0]];
      const { text, conf } = decodeCtcGreedy(outTensor.data as Float32Array, outTensor.dims);
      if (text) {
        lines.push(text);
        confTotal += conf;
      }
    }

    const recognizeMs = Math.round(performance.now() - recStart);
    activeBitmap.close();

    const originalDataUrl = originalCroppedBlob
      ? await blobToDataUrl(originalCroppedBlob)
      : undefined;
    const avgConf = lines.length > 0 ? Math.round((confTotal / lines.length) * 100) : 0;
    const totalMs = Math.round(performance.now() - start);

    self.postMessage({
      id,
      text: lines.join('\n'),
      confidence: avgConf,
      originalDataUrl,
      totalMs,
      timing: {
        preprocessMs,
        initMs,
        recognizeMs,
        totalMs,
        passUsed: 1,
        srcWidth,
        srcHeight,
        srcBytes,
      },
    } satisfies VieSvtrWorkerResponse);
  } catch (err) {
    self.postMessage({
      id,
      error: err instanceof Error ? err.message : 'VieSVTR OCR failed',
    } satisfies VieSvtrWorkerResponse);
  }
});

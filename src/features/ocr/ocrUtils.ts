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

export async function cropRegionBlob(bitmap: ImageBitmap, cropRect: CropRect): Promise<Blob> {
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

export async function blobToDataUrl(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `data:image/png;base64,${btoa(binary)}`;
}

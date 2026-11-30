import QRCode from 'qrcode';

export interface QrWorkerRequest {
  id: number;
  text: string;
  ecLevel: 'L' | 'M' | 'Q' | 'H';
}

export interface QrWorkerResponse {
  id: number;
  svg?: string;
  error?: string;
}

self.addEventListener('message', async (event: MessageEvent<QrWorkerRequest>) => {
  const { id, text, ecLevel } = event.data;
  try {
    const svg = await QRCode.toString(text, {
      type: 'svg',
      errorCorrectionLevel: ecLevel,
      margin: 2,
      color: {
        dark: '#0b0f19',
        light: '#ffffff',
      },
    });
    const response: QrWorkerResponse = { id, svg };
    self.postMessage(response);
  } catch (err) {
    const response: QrWorkerResponse = {
      id,
      error: err instanceof Error ? err.message : 'Failed to generate QR code',
    };
    self.postMessage(response);
  }
});

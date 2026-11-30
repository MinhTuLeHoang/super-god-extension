/**
 * Self-contained region selection overlay injected into the active tab.
 * Lets the user drag-select a region and sends coordinates to the Service Worker.
 */
export function startScreenRegionCapture(): void {
  const HOST_ID = 'super-god-ocr-capture-host';
  const existing = document.getElementById(HOST_ID);
  if (existing) {
    existing.remove();
    return;
  }

  const host = document.createElement('div');
  host.id = HOST_ID;
  host.style.cssText =
    'all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;';
  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = `
    .overlay {
      position: fixed; inset: 0; background: rgba(5, 8, 16, 0.35); cursor: crosshair;
    }
    .banner {
      position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
      background: #0b0f19; color: #f472b6; border: 1px solid rgba(244,114,182,0.5);
      border-radius: 8px; padding: 6px 14px; font-family: -apple-system, sans-serif;
      font-size: 12px; font-weight: 500; box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      pointer-events: none;
    }
    .selection {
      position: fixed; border: 2px solid #00f3ff; background: rgba(0, 243, 255, 0.12);
      box-shadow: 0 0 0 9999px rgba(5, 8, 16, 0.45); display: none; pointer-events: none;
    }
  `;
  shadow.appendChild(style);

  const overlay = document.createElement('div');
  overlay.className = 'overlay';

  const banner = document.createElement('div');
  banner.className = 'banner';
  banner.textContent = 'Drag to select text region for OCR (Esc to cancel)';

  const selection = document.createElement('div');
  selection.className = 'selection';

  shadow.appendChild(overlay);
  shadow.appendChild(selection);
  shadow.appendChild(banner);
  (document.body || document.documentElement).appendChild(host);

  let startX = 0;
  let startY = 0;
  let dragging = false;

  const cleanup = () => {
    window.removeEventListener('keydown', onKeyDown, true);
    host.remove();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      cleanup();
    }
  };
  window.addEventListener('keydown', onKeyDown, true);

  overlay.addEventListener('mousedown', (e) => {
    e.preventDefault();
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    selection.style.display = 'block';
    selection.style.left = `${startX}px`;
    selection.style.top = `${startY}px`;
    selection.style.width = '0px';
    selection.style.height = '0px';
  });

  overlay.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const x = Math.min(startX, e.clientX);
    const y = Math.min(startY, e.clientY);
    const w = Math.abs(e.clientX - startX);
    const h = Math.abs(e.clientY - startY);
    selection.style.left = `${x}px`;
    selection.style.top = `${y}px`;
    selection.style.width = `${w}px`;
    selection.style.height = `${h}px`;
  });

  overlay.addEventListener('mouseup', (e) => {
    if (!dragging) return;
    dragging = false;
    const x = Math.min(startX, e.clientX);
    const y = Math.min(startY, e.clientY);
    const width = Math.abs(e.clientX - startX);
    const height = Math.abs(e.clientY - startY);
    cleanup();

    if (width < 8 || height < 8) return;

    // Wait 2 animation frames so the overlay is completely painted away before captureVisibleTab
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        void chrome.runtime.sendMessage({
          type: 'OCR_CAPTURE_REGION',
          rect: { x, y, width, height, dpr: window.devicePixelRatio || 1 },
        });
      });
    });
  });
}

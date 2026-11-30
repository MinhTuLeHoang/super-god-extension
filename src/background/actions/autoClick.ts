/**
 * Self-contained function injected into the active tab via `chrome.scripting.executeScript`.
 * Must not reference outer module variables or imports.
 */
export function toggleAutoClickFloatMenu(): void {
  const HOST_ID = 'super-god-autoclick-host';
  const existing = document.getElementById(HOST_ID) as
    | (HTMLElement & { __cleanup?: () => void })
    | null;

  if (existing) {
    existing.__cleanup?.();
    existing.remove();
    return;
  }

  interface ClickTarget {
    id: number;
    x: number;
    y: number;
    cps: number;
    most: boolean;
    active: boolean;
    nextAt: number;
    totalClicks: number;
    markerEl: HTMLDivElement;
  }

  const detectSafeMaxCps = (): number => {
    const probe = document.createElement('div');
    const cx = Math.floor(window.innerWidth / 2);
    const cy = Math.floor(window.innerHeight / 2);
    const iters = 150;
    const t0 = performance.now();
    for (let i = 0; i < iters; i++) {
      document.elementFromPoint(cx, cy);
      probe.dispatchEvent(new MouseEvent('click', { bubbles: false, cancelable: true }));
    }
    const elapsedMs = Math.max(0.5, performance.now() - t0);
    const msPerClick = elapsedMs / iters;
    // Reserve max 4ms per 16.6ms frame (~25% CPU budget) so main thread stays responsive
    const perFrameBudgetMs = 4;
    const rawCps = Math.floor((perFrameBudgetMs / msPerClick) * 60);
    return Math.min(240, Math.max(20, rawCps));
  };

  const safeMaxCps = detectSafeMaxCps();

  const host = document.createElement('div') as HTMLElement & { __cleanup?: () => void };
  host.id = HOST_ID;
  host.style.cssText = 'all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;';
  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = `
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; }
    .panel {
      position: fixed; bottom: 20px; right: 20px; width: 310px;
      background: #0b0f19; color: #f1f5f9; border: 1px solid rgba(255,255,255,0.14);
      border-radius: 12px; box-shadow: 0 18px 45px rgba(0,0,0,0.6);
      pointer-events: auto; user-select: none; overflow: hidden;
    }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 10px; background: #111827; border-bottom: 1px solid rgba(255,255,255,0.08);
      cursor: grab;
    }
    .header:active { cursor: grabbing; }
    .title-wrap { display: flex; align-items: center; gap: 6px; }
    .title { font-size: 12px; font-weight: 600; color: #f8fafc; }
    .cap {
      font-size: 10px; color: #10b981; background: rgba(16,185,129,0.12);
      border: 1px solid rgba(16,185,129,0.3); border-radius: 4px; padding: 1px 5px;
    }
    .h-actions { display: flex; align-items: center; gap: 4px; }
    .icon-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: #e2e8f0; border-radius: 6px; width: 24px; height: 24px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 14px; line-height: 1;
    }
    .icon-btn:hover { border-color: rgba(0,243,255,0.5); color: #00f3ff; }
    .icon-btn.close:hover { border-color: rgba(244,63,94,0.5); color: #fb7185; }
    .body { max-height: 230px; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
    .empty {
      border: 1px dashed rgba(255,255,255,0.12); border-radius: 8px;
      padding: 14px 10px; text-align: center; font-size: 11px; color: #64748b;
    }
    .row {
      background: #111827; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 6px;
    }
    .row-top { display: flex; align-items: center; justify-content: space-between; font-size: 11px; }
    .coord { color: #94a3b8; font-family: monospace; font-size: 10px; }
    .row-ctrl { display: flex; align-items: center; gap: 5px; }
    .cps-input {
      width: 68px; background: #0b0f19; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.14); border-radius: 5px;
      padding: 3px 6px; font-size: 11px; outline: none;
    }
    .cps-input:focus { border-color: #00f3ff; }
    .cps-input:disabled { opacity: 0.45; cursor: not-allowed; }
    .most-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05);
      color: #cbd5e1; border-radius: 5px; padding: 3px 7px; font-size: 10px; cursor: pointer;
    }
    .most-btn.on {
      border-color: rgba(16,185,129,0.5); background: rgba(16,185,129,0.18); color: #34d399; font-weight: 600;
    }
    .most-note { font-size: 10px; color: #34d399; }
    .mini-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05);
      color: #e2e8f0; border-radius: 5px; padding: 3px 7px; font-size: 10px; cursor: pointer;
    }
    .mini-btn.run { border-color: rgba(0,243,255,0.45); background: rgba(0,243,255,0.14); color: #00f3ff; }
    .mini-btn.del:hover { border-color: rgba(244,63,94,0.5); color: #fb7185; }
    .footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 10px; border-top: 1px solid rgba(255,255,255,0.08); background: #0d1322;
    }
    .start-all {
      border: 1px solid rgba(16,185,129,0.45); background: rgba(16,185,129,0.18);
      color: #34d399; border-radius: 6px; padding: 5px 12px; font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .start-all.stop {
      border-color: rgba(244,63,94,0.5); background: rgba(244,63,94,0.18); color: #fda4af;
    }
    .hint { font-size: 10px; color: #64748b; }
    .picker {
      position: fixed; inset: 0; cursor: crosshair; background: rgba(0,0,0,0.22);
      pointer-events: auto; display: none; align-items: flex-start; justify-content: center; padding-top: 24px;
    }
    .picker.active { display: flex; }
    .picker-banner {
      background: #0b0f19; color: #00f3ff; border: 1px solid rgba(0,243,255,0.45);
      border-radius: 8px; padding: 7px 14px; font-size: 12px; font-weight: 500;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .marker {
      position: fixed; width: 22px; height: 22px; margin-left: -11px; margin-top: -11px;
      border-radius: 9999px; background: rgba(16,185,129,0.9); color: #04100b;
      border: 2px solid #ffffff; font-size: 10px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.45); pointer-events: auto; cursor: move;
    }
    .marker.running { background: rgba(0,243,255,0.95); animation: pulse 0.8s infinite alternate; }
    @keyframes pulse { from { transform: scale(1); } to { transform: scale(1.16); } }
  `;
  shadow.appendChild(style);

  const markersLayer = document.createElement('div');
  const picker = document.createElement('div');
  picker.className = 'picker';
  picker.innerHTML = '<div class="picker-banner">Click anywhere on page to add Auto Click target (Esc to cancel)</div>';

  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.innerHTML = `
    <div class="header">
      <div class="title-wrap">
        <span class="title">Auto Click</span>
        <span class="cap">Max ~${safeMaxCps}/s</span>
      </div>
      <div class="h-actions">
        <button type="button" class="icon-btn add" title="Add target">+</button>
        <button type="button" class="icon-btn close" title="Close">×</button>
      </div>
    </div>
    <div class="body"></div>
    <div class="footer">
      <button type="button" class="start-all">Start All</button>
      <span class="hint">Esc: Stop All</span>
    </div>
  `;

  shadow.appendChild(markersLayer);
  shadow.appendChild(picker);
  shadow.appendChild(panel);
  (document.body || document.documentElement).appendChild(host);

  const headerEl = panel.querySelector('.header') as HTMLDivElement;
  const bodyEl = panel.querySelector('.body') as HTMLDivElement;
  const addBtn = panel.querySelector('.add') as HTMLButtonElement;
  const closeBtn = panel.querySelector('.close') as HTMLButtonElement;
  const startAllBtn = panel.querySelector('.start-all') as HTMLButtonElement;

  let targets: ClickTarget[] = [];
  let nextId = 1;
  let rafId = 0;

  const stopAll = () => {
    for (const t of targets) t.active = false;
    renderRows();
  };

  const dispatchClickAt = (x: number, y: number) => {
    const stack = document.elementsFromPoint(x, y);
    const targetEl = stack.find((el) => el !== host && !host.contains(el)) as HTMLElement | undefined;
    if (!targetEl) return;
    const opts: MouseEventInit = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: x,
      clientY: y,
    };
    targetEl.dispatchEvent(new PointerEvent('pointerdown', opts));
    targetEl.dispatchEvent(new MouseEvent('mousedown', opts));
    targetEl.dispatchEvent(new PointerEvent('pointerup', opts));
    targetEl.dispatchEvent(new MouseEvent('mouseup', opts));
    targetEl.dispatchEvent(new MouseEvent('click', opts));
  };

  let lastFrame = performance.now();
  const tick = (now: number) => {
    const frameDelta = now - lastFrame;
    lastFrame = now;
    const frameStart = performance.now();
    // Adaptive frame budget: skip excess clicks if page frame already dropped > 28ms
    const budgetMs = frameDelta > 28 ? 1.5 : 4;

    for (const t of targets) {
      if (!t.active) continue;
      const cps = t.most ? safeMaxCps : Math.min(safeMaxCps, Math.max(1, t.cps));
      const interval = 1000 / cps;
      if (t.nextAt === 0) t.nextAt = now;

      let clicksThisTarget = 0;
      while (t.nextAt <= now && clicksThisTarget < 8) {
        if (performance.now() - frameStart >= budgetMs) {
          t.nextAt = now + interval;
          break;
        }
        dispatchClickAt(t.x, t.y);
        t.totalClicks += 1;
        t.nextAt += interval;
        clicksThisTarget += 1;
      }
      if (now - t.nextAt > 200) t.nextAt = now + interval;
    }

    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  const createMarker = (target: ClickTarget): HTMLDivElement => {
    const m = document.createElement('div');
    m.className = 'marker';
    m.textContent = String(target.id);
    m.style.left = `${target.x}px`;
    m.style.top = `${target.y}px`;

    m.addEventListener('mousedown', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const onMove = (mv: MouseEvent) => {
        target.x = Math.round(Math.min(Math.max(4, mv.clientX), window.innerWidth - 4));
        target.y = Math.round(Math.min(Math.max(4, mv.clientY), window.innerHeight - 4));
        m.style.left = `${target.x}px`;
        m.style.top = `${target.y}px`;
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        renderRows();
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    markersLayer.appendChild(m);
    return m;
  };

  function renderRows() {
    for (const t of targets) {
      t.markerEl.classList.toggle('running', t.active);
    }

    const anyActive = targets.some((t) => t.active);
    startAllBtn.textContent = anyActive ? 'Stop All' : 'Start All';
    startAllBtn.classList.toggle('stop', anyActive);

    if (targets.length === 0) {
      bodyEl.innerHTML = '<div class="empty">Click <b>+</b> above to pick a click target on screen.</div>';
      return;
    }

    bodyEl.innerHTML = '';
    for (const t of targets) {
      const row = document.createElement('div');
      row.className = 'row';
      row.innerHTML = `
        <div class="row-top">
          <span><b>#${t.id}</b> <span class="coord">(${t.x}, ${t.y})</span></span>
          ${t.most ? `<span class="most-note">Most (~${safeMaxCps}/s)</span>` : `<span class="coord">max ${safeMaxCps}/s</span>`}
        </div>
        <div class="row-ctrl">
          <input type="number" class="cps-input" min="1" max="${safeMaxCps}" value="${t.most ? safeMaxCps : t.cps}" ${t.most ? 'disabled' : ''} />
          <button type="button" class="most-btn ${t.most ? 'on' : ''}">Most</button>
          <button type="button" class="mini-btn ${t.active ? 'run' : ''}">${t.active ? 'Pause' : 'Start'}</button>
          <button type="button" class="mini-btn del">×</button>
        </div>
      `;

      const input = row.querySelector('.cps-input') as HTMLInputElement;
      const mostBtn = row.querySelector('.most-btn') as HTMLButtonElement;
      const toggleBtn = row.querySelectorAll('.mini-btn')[0] as HTMLButtonElement;
      const delBtn = row.querySelector('.del') as HTMLButtonElement;

      input.addEventListener('change', () => {
        const parsed = Number(input.value) || 1;
        t.cps = Math.min(safeMaxCps, Math.max(1, Math.round(parsed)));
        input.value = String(t.cps);
      });

      mostBtn.addEventListener('click', () => {
        t.most = !t.most;
        renderRows();
      });

      toggleBtn.addEventListener('click', () => {
        t.active = !t.active;
        t.nextAt = 0;
        renderRows();
      });

      delBtn.addEventListener('click', () => {
        t.markerEl.remove();
        targets = targets.filter((item) => item.id !== t.id);
        renderRows();
      });

      bodyEl.appendChild(row);
    }
  }

  // Draggable Float Panel
  headerEl.addEventListener('mousedown', (ev) => {
    if ((ev.target as HTMLElement).closest('button')) return;
    ev.preventDefault();
    const rect = panel.getBoundingClientRect();
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
    panel.style.left = `${rect.left}px`;
    panel.style.top = `${rect.top}px`;
    const offsetX = ev.clientX - rect.left;
    const offsetY = ev.clientY - rect.top;

    const onMove = (mv: MouseEvent) => {
      const x = Math.min(Math.max(8, mv.clientX - offsetX), window.innerWidth - rect.width - 8);
      const y = Math.min(Math.max(8, mv.clientY - offsetY), window.innerHeight - rect.height - 8);
      panel.style.left = `${x}px`;
      panel.style.top = `${y}px`;
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  });

  addBtn.addEventListener('click', () => {
    picker.classList.add('active');
  });

  picker.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    picker.classList.remove('active');
    const newTarget: ClickTarget = {
      id: nextId++,
      x: Math.round(ev.clientX),
      y: Math.round(ev.clientY),
      cps: Math.min(10, safeMaxCps),
      most: false,
      active: false,
      nextAt: 0,
      totalClicks: 0,
      markerEl: null as unknown as HTMLDivElement,
    };
    newTarget.markerEl = createMarker(newTarget);
    targets.push(newTarget);
    renderRows();
  });

  startAllBtn.addEventListener('click', () => {
    const anyActive = targets.some((t) => t.active);
    for (const t of targets) {
      t.active = !anyActive;
      t.nextAt = 0;
    }
    renderRows();
  });

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key !== 'Escape') return;
    if (picker.classList.contains('active')) {
      picker.classList.remove('active');
      return;
    }
    if (targets.some((t) => t.active)) {
      stopAll();
    }
  };
  window.addEventListener('keydown', onKeyDown, true);

  const cleanup = () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown, true);
  };
  host.__cleanup = cleanup;

  closeBtn.addEventListener('click', () => {
    cleanup();
    host.remove();
  });

  renderRows();
}

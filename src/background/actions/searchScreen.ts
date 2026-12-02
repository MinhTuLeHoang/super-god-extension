/**
 * Self-contained function injected into the active tab via `chrome.scripting.executeScript`.
 * Must not reference outer module variables or imports.
 */
export function toggleSearchScreenFloatMenu(): void {
  const HOST_ID = 'super-god-search-host';
  const HL_STYLE_ID = 'super-god-search-hl-style';
  const HL_TAG = 'sg-hl';
  const HL_CONTENT_TAG = 'sg-hl-content';
  const ACTIVE_CLASS = 'sg-hl-active';
  const MAX_MATCHES = 5000;

  const existing = document.getElementById(HOST_ID) as
    | (HTMLElement & { __cleanup?: () => void })
    | null;

  if (existing) {
    existing.__cleanup?.();
    existing.remove();
    return;
  }

  interface ColorSwatch {
    hex: string;
    bg: string;
    border: string;
    shadow: string;
  }

  interface SearchTerm {
    id: number;
    text: string;
    swatch: ColorSwatch;
    enabled: boolean;
    count: number;
  }

  interface MatchGroup {
    els: HTMLElement[];
    orderNode: Node;
  }

  interface BlockRun {
    text: string;
    nodes: Text[];
    offsets: number[];
  }

  interface PendingSegment {
    node: Text;
    start: number;
    end: number;
    swatch: ColorSwatch;
    group: MatchGroup;
  }

  // 7 preset pastel colors (excluding yellow, reserved for the active search result)
  const PASTEL_PALETTE: ColorSwatch[] = [
    {
      hex: '#a5f3fc',
      bg: 'rgba(165, 243, 252, 0.45)',
      border: 'rgba(6, 182, 212, 0.55)',
      shadow: '0 1px 4px rgba(6, 182, 212, 0.28)',
    },
    {
      hex: '#fbcfe8',
      bg: 'rgba(251, 207, 232, 0.48)',
      border: 'rgba(236, 72, 153, 0.50)',
      shadow: '0 1px 4px rgba(236, 72, 153, 0.25)',
    },
    {
      hex: '#bbf7d0',
      bg: 'rgba(187, 247, 208, 0.48)',
      border: 'rgba(34, 197, 94, 0.50)',
      shadow: '0 1px 4px rgba(34, 197, 94, 0.25)',
    },
    {
      hex: '#ddd6fe',
      bg: 'rgba(221, 214, 254, 0.50)',
      border: 'rgba(139, 92, 246, 0.50)',
      shadow: '0 1px 4px rgba(139, 92, 246, 0.25)',
    },
    {
      hex: '#fed7aa',
      bg: 'rgba(254, 215, 170, 0.50)',
      border: 'rgba(249, 115, 22, 0.50)',
      shadow: '0 1px 4px rgba(249, 115, 22, 0.25)',
    },
    {
      hex: '#bfdbfe',
      bg: 'rgba(191, 219, 254, 0.50)',
      border: 'rgba(59, 130, 246, 0.50)',
      shadow: '0 1px 4px rgba(59, 130, 246, 0.25)',
    },
    {
      hex: '#fecdd3',
      bg: 'rgba(254, 205, 211, 0.48)',
      border: 'rgba(244, 63, 94, 0.50)',
      shadow: '0 1px 4px rgba(244, 63, 94, 0.25)',
    },
  ];

  const LIVE_SWATCH: ColorSwatch = {
    hex: '#fef08a',
    bg: 'rgba(254, 240, 138, 0.48)',
    border: 'rgba(234, 179, 8, 0.60)',
    shadow: '0 1px 5px rgba(234, 179, 8, 0.30)',
  };

  const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
    const sN = s / 100;
    const lN = l / 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = sN * Math.min(lN, 1 - lN);
    const f = (n: number) => lN - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return [Math.round(255 * f(0)), Math.round(255 * f(8)), Math.round(255 * f(4))];
  };

  const toHex = (r: number, g: number, b: number): string =>
    `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;

  const hexToRgb = (hex: string): [number, number, number] => {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  };

  const pickNextColorSwatch = (existingTerms: SearchTerm[]): ColorSwatch => {
    const usedHexes = new Set(existingTerms.map((t) => t.swatch.hex.toLowerCase()));
    for (const preset of PASTEL_PALETTE) {
      if (!usedHexes.has(preset.hex.toLowerCase())) {
        return preset;
      }
    }

    // More than 7 keywords: generate a unique random pastel color
    const existingRgbs = existingTerms.map((t) => hexToRgb(t.swatch.hex));
    for (let attempt = 0; attempt < 60; attempt++) {
      const h = Math.floor(Math.random() * 360);
      const s = 68 + Math.floor(Math.random() * 22);
      const l = 76 + Math.floor(Math.random() * 12);
      const [r, g, b] = hslToRgb(h, s, l);
      const hex = toHex(r, g, b);
      if (usedHexes.has(hex)) continue;

      const tooClose = existingRgbs.some(([er, eg, eb]) => Math.hypot(r - er, g - eg, b - eb) < 32);
      if (!tooClose || attempt >= 45) {
        return {
          hex,
          bg: `rgba(${r}, ${g}, ${b}, 0.48)`,
          border: `rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)}, 0.55)`,
          shadow: `0 1px 4px rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)}, 0.28)`,
        };
      }
    }

    for (let i = 0; i < 360; i++) {
      const [r, g, b] = hslToRgb((i * 37) % 360, 75, 82);
      const hex = toHex(r, g, b);
      if (!usedHexes.has(hex)) {
        return {
          hex,
          bg: `rgba(${r}, ${g}, ${b}, 0.48)`,
          border: `rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)}, 0.55)`,
          shadow: `0 1px 4px rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)}, 0.28)`,
        };
      }
    }
    return {
      hex: '#e2e8f0',
      bg: 'rgba(226, 232, 240, 0.48)',
      border: 'rgba(148, 163, 184, 0.55)',
      shadow: '0 1px 4px rgba(100, 116, 139, 0.25)',
    };
  };

  let nextTermId = 1;
  let caseSensitive = false;
  let wholeWord = false;
  let useRegex = false;
  const terms: SearchTerm[] = [];
  let matchGroups: MatchGroup[] = [];
  let activeIndex = -1;
  let debounceTimer: number | null = null;
  let regexError = false;

  // Inject zero-layout-shift styles for <sg-hl> and <sg-hl-content>
  let hlStyleEl = document.getElementById(HL_STYLE_ID) as HTMLStyleElement | null;
  if (!hlStyleEl) {
    hlStyleEl = document.createElement('style');
    hlStyleEl.id = HL_STYLE_ID;
    hlStyleEl.textContent = `
      ${HL_TAG} {
        display: inline !important;
        position: relative !important;
        isolation: isolate !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        background: transparent !important;
        font: inherit !important;
        color: inherit !important;
        line-height: inherit !important;
        letter-spacing: inherit !important;
      }
      ${HL_CONTENT_TAG} {
        position: absolute !important;
        inset: -1px -2px !important;
        border-radius: 4px !important;
        pointer-events: none !important;
        box-sizing: border-box !important;
        z-index: -1 !important;
      }
      ${HL_TAG}.sg-seg-first > ${HL_CONTENT_TAG} {
        right: 0 !important;
        border-right: none !important;
        border-top-right-radius: 0 !important;
        border-bottom-right-radius: 0 !important;
        clip-path: inset(-10px 0 -10px -10px) !important;
      }
      ${HL_TAG}.sg-seg-mid > ${HL_CONTENT_TAG} {
        left: 0 !important;
        right: 0 !important;
        border-left: none !important;
        border-right: none !important;
        border-radius: 0 !important;
        clip-path: inset(-10px 0 -10px 0) !important;
      }
      ${HL_TAG}.sg-seg-last > ${HL_CONTENT_TAG} {
        left: 0 !important;
        border-left: none !important;
        border-top-left-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
        clip-path: inset(-10px -10px -10px 0) !important;
      }
      ${HL_TAG}.${ACTIVE_CLASS} > ${HL_CONTENT_TAG} {
        background: rgba(250, 204, 21, 0.65) !important;
        border-color: rgba(234, 179, 8, 0.95) !important;
        border-width: 1.5px !important;
        box-shadow: 0 2px 8px rgba(234, 179, 8, 0.45) !important;
      }
    `;
    (document.head || document.documentElement).appendChild(hlStyleEl);
  }

  const unwrapAllHighlights = () => {
    const existingHls = document.querySelectorAll(HL_TAG);
    const parentsToNormalize = new Set<Node>();
    for (let i = 0; i < existingHls.length; i++) {
      const hl = existingHls[i];
      const parent = hl.parentNode;
      if (!parent) continue;
      const contentNodes = hl.querySelectorAll(HL_CONTENT_TAG);
      for (let j = 0; j < contentNodes.length; j++) {
        contentNodes[j].remove();
      }
      while (hl.firstChild) {
        parent.insertBefore(hl.firstChild, hl);
      }
      parent.removeChild(hl);
      parentsToNormalize.add(parent);
    }
    for (const p of parentsToNormalize) {
      p.normalize();
    }
    matchGroups = [];
  };

  // Build Floating Shadow DOM UI
  const host = document.createElement('div') as HTMLElement & { __cleanup?: () => void };
  host.id = HOST_ID;
  host.style.cssText =
    'all: initial; position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;';
  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = `
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; }
    .panel {
      position: fixed; top: 18px; right: 18px; width: 330px; z-index: 10;
      background: #0b0f19; color: #f1f5f9; border: 1px solid rgba(255,255,255,0.14);
      border-radius: 12px; box-shadow: 0 18px 45px rgba(0,0,0,0.65);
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
    .badge {
      font-size: 10px; color: #fde047; background: rgba(250,204,21,0.12);
      border: 1px solid rgba(250,204,21,0.35); border-radius: 4px; padding: 1px 6px;
      font-variant-numeric: tabular-nums;
    }
    .badge.empty { color: #64748b; background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); }
    .badge.err { color: #fb7185; background: rgba(244,63,94,0.12); border-color: rgba(244,63,94,0.35); }
    .h-actions { display: flex; align-items: center; gap: 4px; }
    .icon-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: #e2e8f0; border-radius: 6px; width: 24px; height: 24px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 13px; line-height: 1;
    }
    .icon-btn:hover { border-color: rgba(0,243,255,0.5); color: #00f3ff; }
    .icon-btn.close:hover { border-color: rgba(244,63,94,0.5); color: #fb7185; }
    .search-bar {
      padding: 8px; display: flex; flex-direction: column; gap: 6px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .input-row { display: flex; align-items: center; gap: 5px; }
    .search-input {
      flex: 1; min-width: 0; background: #111827; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.14); border-radius: 7px;
      padding: 6px 8px; font-size: 12px; outline: none; user-select: text;
    }
    .search-input:focus { border-color: rgba(0,243,255,0.6); }
    .search-input::placeholder { color: #64748b; }
    .add-btn {
      border: 1px solid rgba(0,243,255,0.4); background: rgba(0,243,255,0.12);
      color: #00f3ff; border-radius: 7px; padding: 6px 9px;
      font-size: 11px; font-weight: 600; cursor: pointer; white-space: nowrap;
    }
    .add-btn:hover { background: rgba(0,243,255,0.22); }
    .ctrl-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .toggles { display: flex; align-items: center; gap: 4px; }
    .opt-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04);
      color: #94a3b8; border-radius: 5px; padding: 3px 7px;
      font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .opt-btn:hover { color: #e2e8f0; border-color: rgba(255,255,255,0.25); }
    .opt-btn.on {
      border-color: rgba(0,243,255,0.55); background: rgba(0,243,255,0.14); color: #00f3ff;
    }
    .nav-btns { display: flex; align-items: center; gap: 4px; }
    .nav-btn {
      border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.06);
      color: #cbd5e1; border-radius: 5px; width: 24px; height: 22px;
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 10px;
    }
    .nav-btn:hover:not(:disabled) { border-color: rgba(0,243,255,0.5); color: #00f3ff; }
    .nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .terms-body {
      max-height: 190px; overflow-y: auto; padding: 8px;
      display: flex; flex-direction: column; gap: 5px;
    }
    .empty-state {
      border: 1px dashed rgba(255,255,255,0.1); border-radius: 8px;
      padding: 10px; text-align: center; font-size: 11px; color: #64748b;
    }
    .term-row {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      background: #111827; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 7px; padding: 5px 8px; font-size: 11px;
    }
    .term-row.muted { opacity: 0.45; }
    .term-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
    .dot {
      width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; cursor: pointer;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.22);
    }
    .term-text {
      color: #f1f5f9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      user-select: text;
    }
    .term-right { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
    .term-count {
      font-size: 10px; color: #94a3b8; background: rgba(255,255,255,0.06);
      border-radius: 4px; padding: 1px 5px; font-variant-numeric: tabular-nums;
    }
    .rm-btn {
      border: none; background: transparent; color: #64748b; cursor: pointer;
      font-size: 13px; line-height: 1; padding: 0 2px;
    }
    .rm-btn:hover { color: #fb7185; }
    .footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 6px 10px; background: #0f172a; border-top: 1px solid rgba(255,255,255,0.08);
      font-size: 10px; color: #64748b;
    }
    .clear-all {
      border: none; background: transparent; color: #94a3b8;
      cursor: pointer; font-size: 10px; padding: 0;
    }
    .clear-all:hover { color: #fb7185; }
  `;

  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.innerHTML = `
    <div class="header">
      <div class="title-wrap">
        <span class="title">Search Screen</span>
        <span class="badge empty" data-role="counter">0 / 0</span>
      </div>
      <div class="h-actions">
        <button class="icon-btn close" title="Close (Esc)" data-role="close">×</button>
      </div>
    </div>
    <div class="search-bar">
      <div class="input-row">
        <input class="search-input" type="text" placeholder="Type text & press Enter to add..." data-role="input" />
        <button class="add-btn" data-role="add" title="Add search term">+ Add</button>
      </div>
      <div class="ctrl-row">
        <div class="toggles">
          <button class="opt-btn" data-role="case" title="Case Sensitive (Aa)">Aa</button>
          <button class="opt-btn" data-role="word" title="Whole Word">W</button>
          <button class="opt-btn" data-role="regex" title="Regular Expression">.*</button>
        </div>
        <div class="nav-btns">
          <button class="nav-btn" data-role="prev" title="Previous match (Shift+Enter)" disabled>▲</button>
          <button class="nav-btn" data-role="next" title="Next match (Enter)" disabled>▼</button>
        </div>
      </div>
    </div>
    <div class="terms-body" data-role="terms"></div>
    <div class="footer">
      <span>Enter: add/next · Esc: close</span>
      <button class="clear-all" data-role="clear">Clear all</button>
    </div>
  `;

  shadow.appendChild(style);
  shadow.appendChild(panel);
  document.documentElement.appendChild(host);

  const headerEl = panel.querySelector('.header') as HTMLElement;
  const counterEl = panel.querySelector('[data-role="counter"]') as HTMLElement;
  const closeBtn = panel.querySelector('[data-role="close"]') as HTMLButtonElement;
  const inputEl = panel.querySelector('[data-role="input"]') as HTMLInputElement;
  const addBtn = panel.querySelector('[data-role="add"]') as HTMLButtonElement;
  const caseBtn = panel.querySelector('[data-role="case"]') as HTMLButtonElement;
  const wordBtn = panel.querySelector('[data-role="word"]') as HTMLButtonElement;
  const regexBtn = panel.querySelector('[data-role="regex"]') as HTMLButtonElement;
  const prevBtn = panel.querySelector('[data-role="prev"]') as HTMLButtonElement;
  const nextBtn = panel.querySelector('[data-role="next"]') as HTMLButtonElement;
  const termsEl = panel.querySelector('[data-role="terms"]') as HTMLElement;
  const clearBtn = panel.querySelector('[data-role="clear"]') as HTMLButtonElement;

  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') {
      e.stopPropagation();
    }
  });

  // Draggable panel
  let dragging = false;
  let dragDx = 0;
  let dragDy = 0;
  headerEl.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragging = true;
    const rect = panel.getBoundingClientRect();
    panel.style.left = `${rect.left}px`;
    panel.style.top = `${rect.top}px`;
    panel.style.right = 'auto';
    dragDx = e.clientX - rect.left;
    dragDy = e.clientY - rect.top;
    headerEl.setPointerCapture(e.pointerId);
  });
  headerEl.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const x = Math.max(8, Math.min(window.innerWidth - panel.offsetWidth - 8, e.clientX - dragDx));
    const y = Math.max(8, Math.min(window.innerHeight - panel.offsetHeight - 8, e.clientY - dragDy));
    panel.style.left = `${x}px`;
    panel.style.top = `${y}px`;
  });
  headerEl.addEventListener('pointerup', () => {
    dragging = false;
  });

  // Normalize &nbsp;, unicode spaces, and collapsed HTML whitespace
  const normalizeQueryText = (str: string): string =>
    str
      .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
      .replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\t\r\n ]+/g, ' ');

  const isSpaceChar = (code: number): boolean =>
    code === 0x20 ||
    code === 0x09 ||
    code === 0x0a ||
    code === 0x0d ||
    code === 0x00a0 ||
    code === 0x1680 ||
    (code >= 0x2000 && code <= 0x200a) ||
    code === 0x202f ||
    code === 0x205f ||
    code === 0x3000;

  const isZeroWidthChar = (code: number): boolean =>
    code === 0x200b || code === 0x200c || code === 0x200d || code === 0xfeff || code === 0x00ad;

  const escapeRegExp = (str: string): string => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const buildMatcher = (raw: string): RegExp | null => {
    if (!raw) return null;
    try {
      const normalized = useRegex ? raw : normalizeQueryText(raw);
      let pattern = useRegex ? normalized : escapeRegExp(normalized);
      if (wholeWord) {
        pattern = `\\b(?:${pattern})\\b`;
      }
      const flags = caseSensitive ? 'g' : 'gi';
      return new RegExp(pattern, flags);
    } catch {
      regexError = true;
      return null;
    }
  };

  const SKIP_TAGS = new Set([
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'TEXTAREA',
    'INPUT',
    'SELECT',
    'SVG',
  ]);
  const INLINE_DISPLAYS = new Set(['inline', 'inline-block', 'inline-flex', 'inline-grid', 'contents']);

  const collectBlockRuns = (): BlockRun[] => {
    const root = document.body;
    if (!root) return [];

    const blockMap = new Map<Element, boolean>();
    const isBlockBoundaryEl = (el: Element): boolean => {
      const cached = blockMap.get(el);
      if (cached !== undefined) return cached;
      const disp = getComputedStyle(el).display;
      const isBlock = !INLINE_DISPLAYS.has(disp);
      blockMap.set(el, isBlock);
      return isBlock;
    };

    const runs: BlockRun[] = [];
    let currentBlockContainer: Element | null = null;
    let curChars: string[] = [];
    let curNodes: Text[] = [];
    let curOffsets: number[] = [];
    let prevWasSpace = false;

    const flushRun = () => {
      if (curChars.length > 0) {
        runs.push({
          text: curChars.join(''),
          nodes: curNodes,
          offsets: curOffsets,
        });
        curChars = [];
        curNodes = [];
        curOffsets = [];
      }
      prevWasSpace = false;
    };

    const findNearestBlockAncestor = (el: Element): Element => {
      let cur: Element | null = el;
      while (cur && cur !== root) {
        if (isBlockBoundaryEl(cur)) return cur;
        cur = cur.parentElement;
      }
      return root;
    };

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as Element;
          if (el.id === HOST_ID || el.tagName.toLowerCase() === HL_CONTENT_TAG) {
            return NodeFilter.FILTER_REJECT;
          }
          if (SKIP_TAGS.has(el.tagName)) {
            return NodeFilter.FILTER_REJECT;
          }
          const checkVis = (el as HTMLElement & { checkVisibility?: () => boolean }).checkVisibility;
          if (typeof checkVis === 'function' && !checkVis.call(el)) {
            return NodeFilter.FILTER_REJECT;
          }
          if (el.tagName === 'BR' || el.tagName === 'HR') {
            flushRun();
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_SKIP;
        }

        const textNode = node as Text;
        const raw = textNode.nodeValue;
        if (!raw) return NodeFilter.FILTER_REJECT;
        const parent = textNode.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest(`#${HOST_ID}, ${HL_CONTENT_TAG}`)) {
          return NodeFilter.FILTER_REJECT;
        }

        const blockAncestor = findNearestBlockAncestor(parent);
        if (blockAncestor !== currentBlockContainer) {
          flushRun();
          currentBlockContainer = blockAncestor;
        }

        for (let i = 0; i < raw.length; i++) {
          const code = raw.charCodeAt(i);
          if (isZeroWidthChar(code)) continue;
          if (isSpaceChar(code)) {
            if (!prevWasSpace) {
              curChars.push(' ');
              curNodes.push(textNode);
              curOffsets.push(i);
              prevWasSpace = true;
            }
          } else {
            curChars.push(raw[i]);
            curNodes.push(textNode);
            curOffsets.push(i);
            prevWasSpace = false;
          }
        }

        return NodeFilter.FILTER_ACCEPT;
      },
    });

    while (walker.nextNode()) {
      // TreeWalker invokes acceptNode for traversal
    }
    flushRun();
    return runs;
  };

  const wrapSegmentInNode = (
    node: Text,
    start: number,
    end: number,
    swatch: ColorSwatch,
  ): HTMLElement => {
    node.splitText(end);
    const matchTextNode = node.splitText(start);

    const hl = document.createElement(HL_TAG);
    const hlContent = document.createElement(HL_CONTENT_TAG);
    hlContent.style.background = swatch.bg;
    hlContent.style.border = `1px solid ${swatch.border}`;
    hlContent.style.boxShadow = swatch.shadow;

    matchTextNode.parentNode?.insertBefore(hl, matchTextNode);
    hl.appendChild(matchTextNode);
    hl.appendChild(hlContent);
    return hl;
  };

  const updateActiveHighlight = (scroll: boolean) => {
    for (let i = 0; i < matchGroups.length; i++) {
      const isActive = i === activeIndex;
      for (const el of matchGroups[i].els) {
        el.classList.toggle(ACTIVE_CLASS, isActive);
      }
    }
    if (scroll && activeIndex >= 0 && activeIndex < matchGroups.length) {
      matchGroups[activeIndex].els[0]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    }

    if (regexError) {
      counterEl.textContent = 'Invalid regex';
      counterEl.className = 'badge err';
    } else if (matchGroups.length === 0) {
      counterEl.textContent = '0 / 0';
      counterEl.className = 'badge empty';
    } else {
      counterEl.textContent = `${activeIndex + 1} / ${matchGroups.length}`;
      counterEl.className = 'badge';
    }
    prevBtn.disabled = matchGroups.length === 0;
    nextBtn.disabled = matchGroups.length === 0;
  };

  const runSearch = (preserveIndex = false) => {
    unwrapAllHighlights();
    regexError = false;
    for (const t of terms) {
      t.count = 0;
    }

    const liveInput = inputEl.value.trim();
    const alreadyInTerms = terms.some((t) =>
      caseSensitive ? t.text === liveInput : t.text.toLowerCase() === liveInput.toLowerCase(),
    );

    const activeQueries: Array<{
      id: number;
      regex: RegExp;
      swatch: ColorSwatch;
      term?: SearchTerm;
    }> = [];

    for (const t of terms) {
      if (!t.enabled) continue;
      const rx = buildMatcher(t.text);
      if (rx) {
        activeQueries.push({
          id: t.id,
          regex: rx,
          swatch: t.swatch,
          term: t,
        });
      }
    }

    if (liveInput && !alreadyInTerms) {
      const rx = buildMatcher(liveInput);
      if (rx) {
        activeQueries.push({
          id: -1,
          regex: rx,
          swatch: LIVE_SWATCH,
        });
      }
    }

    if (activeQueries.length > 0) {
      let totalMatches = 0;

      for (const q of activeQueries) {
        if (totalMatches >= MAX_MATCHES) break;
        const runs = collectBlockRuns();
        const segmentsByNode = new Map<Text, PendingSegment[]>();

        for (const run of runs) {
          if (totalMatches >= MAX_MATCHES) break;
          q.regex.lastIndex = 0;
          let m: RegExpExecArray | null;
          while ((m = q.regex.exec(run.text)) !== null) {
            if (m[0].length === 0) {
              q.regex.lastIndex++;
              continue;
            }
            const startIdx = m.index;
            const endIdx = m.index + m[0].length - 1;
            const group: MatchGroup = { els: [], orderNode: run.nodes[startIdx] };

            // Split the matched range across any inline Text node boundaries
            let segStart = startIdx;
            while (segStart <= endIdx) {
              const curNode = run.nodes[segStart];
              let segEnd = segStart;
              while (segEnd + 1 <= endIdx && run.nodes[segEnd + 1] === curNode) {
                segEnd++;
              }
              const rawStart = run.offsets[segStart];
              const rawEnd = run.offsets[segEnd] + 1;
              let arr = segmentsByNode.get(curNode);
              if (!arr) {
                arr = [];
                segmentsByNode.set(curNode, arr);
              }
              arr.push({
                node: curNode,
                start: rawStart,
                end: rawEnd,
                swatch: q.swatch,
                group,
              });
              segStart = segEnd + 1;
            }

            matchGroups.push(group);
            if (q.term) q.term.count++;
            totalMatches++;
            if (totalMatches >= MAX_MATCHES) break;
          }
        }

        // Wrap segments end-to-start per Text node so offsets stay valid
        for (const [node, segs] of segmentsByNode.entries()) {
          segs.sort((a, b) => b.start - a.start);
          for (const seg of segs) {
            const hlEl = wrapSegmentInNode(node, seg.start, seg.end, seg.swatch);
            seg.group.els.unshift(hlEl);
          }
        }
      }

      // Sort segments within each match group in document order & mark seamless pill boundaries
      for (const group of matchGroups) {
        const len = group.els.length;
        if (len > 1) {
          group.els.sort((a, b) => {
            if (a === b) return 0;
            const pos = a.compareDocumentPosition(b);
            if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
            if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
            return 0;
          });
          for (let i = 0; i < len; i++) {
            if (i === 0) group.els[i].classList.add('sg-seg-first');
            else if (i === len - 1) group.els[i].classList.add('sg-seg-last');
            else group.els[i].classList.add('sg-seg-mid');
          }
        }
      }

      // Sort match groups in document order for ▲ / ▼ navigation
      if (activeQueries.length > 1 && matchGroups.length > 1) {
        matchGroups.sort((a, b) => {
          const elA = a.els[0];
          const elB = b.els[0];
          if (!elA || !elB || elA === elB) return 0;
          const pos = elA.compareDocumentPosition(elB);
          if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
          if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
          return 0;
        });
      }
    }

    if (matchGroups.length === 0) {
      activeIndex = -1;
    } else if (!preserveIndex || activeIndex < 0 || activeIndex >= matchGroups.length) {
      activeIndex = 0;
    }

    renderTerms();
    updateActiveHighlight(false);
  };

  const renderTerms = () => {
    termsEl.innerHTML = '';
    if (terms.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Add multiple keywords above to highlight them together.';
      termsEl.appendChild(empty);
      return;
    }

    for (const term of terms) {
      const row = document.createElement('div');
      row.className = `term-row${term.enabled ? '' : ' muted'}`;

      const left = document.createElement('div');
      left.className = 'term-left';

      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = term.swatch.hex;
      dot.title = term.enabled ? 'Click to mute term' : 'Click to enable term';
      dot.addEventListener('click', () => {
        term.enabled = !term.enabled;
        runSearch();
      });

      const label = document.createElement('span');
      label.className = 'term-text';
      label.textContent = term.text;
      label.title = term.text;

      left.appendChild(dot);
      left.appendChild(label);

      const right = document.createElement('div');
      right.className = 'term-right';

      const count = document.createElement('span');
      count.className = 'term-count';
      count.textContent = String(term.count);

      const rm = document.createElement('button');
      rm.className = 'rm-btn';
      rm.textContent = '×';
      rm.title = 'Remove term';
      rm.addEventListener('click', () => {
        const idx = terms.findIndex((t) => t.id === term.id);
        if (idx >= 0) {
          terms.splice(idx, 1);
          runSearch();
        }
      });

      right.appendChild(count);
      right.appendChild(rm);
      row.appendChild(left);
      row.appendChild(right);
      termsEl.appendChild(row);
    }
  };

  const addTerm = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const exists = terms.some((t) =>
      caseSensitive ? t.text === text : t.text.toLowerCase() === text.toLowerCase(),
    );
    if (!exists) {
      terms.push({
        id: nextTermId++,
        text,
        swatch: pickNextColorSwatch(terms),
        enabled: true,
        count: 0,
      });
    }
    inputEl.value = '';
    runSearch();
  };

  const stepMatch = (delta: number) => {
    if (matchGroups.length === 0) return;
    activeIndex = (activeIndex + delta + matchGroups.length) % matchGroups.length;
    updateActiveHighlight(true);
  };

  addBtn.addEventListener('click', () => {
    addTerm(inputEl.value);
    inputEl.focus();
  });

  inputEl.addEventListener('input', () => {
    if (debounceTimer !== null) window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => runSearch(), 120);
  });

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) {
        stepMatch(-1);
        return;
      }
      if (inputEl.value.trim()) {
        addTerm(inputEl.value);
      } else {
        stepMatch(1);
      }
    }
  });

  caseBtn.addEventListener('click', () => {
    caseSensitive = !caseSensitive;
    caseBtn.classList.toggle('on', caseSensitive);
    runSearch();
  });

  wordBtn.addEventListener('click', () => {
    wholeWord = !wholeWord;
    wordBtn.classList.toggle('on', wholeWord);
    runSearch();
  });

  regexBtn.addEventListener('click', () => {
    useRegex = !useRegex;
    regexBtn.classList.toggle('on', useRegex);
    runSearch();
  });

  prevBtn.addEventListener('click', () => stepMatch(-1));
  nextBtn.addEventListener('click', () => stepMatch(1));

  clearBtn.addEventListener('click', () => {
    terms.length = 0;
    inputEl.value = '';
    runSearch();
    inputEl.focus();
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      cleanup();
      host.remove();
    }
  };
  window.addEventListener('keydown', onKeyDown, true);

  const cleanup = () => {
    if (debounceTimer !== null) window.clearTimeout(debounceTimer);
    window.removeEventListener('keydown', onKeyDown, true);
    unwrapAllHighlights();
    hlStyleEl?.remove();
  };
  host.__cleanup = cleanup;

  closeBtn.addEventListener('click', () => {
    cleanup();
    host.remove();
  });

  renderTerms();
  window.setTimeout(() => inputEl.focus(), 30);
}

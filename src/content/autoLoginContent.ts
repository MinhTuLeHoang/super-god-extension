import type { AutoLoginField } from '@/features/auto-login/types';
import { probeRuleTargetInPage } from './probe';

type ContentMessage =
  | {
      type: 'AUTO_LOGIN_PROBE';
      textPatterns: string[];
      customSelector: string;
      skipIfPasswordVisible: boolean;
      fields: AutoLoginField[];
    }
  | { type: 'AUTO_LOGIN_DOM_CLICK'; x: number; y: number }
  | { type: 'AUTO_LOGIN_START_PICKER' };

function buildUniqueSelector(el: Element): string {
  if (el.id) {
    return `#${CSS.escape(el.id)}`;
  }
  const testId = el.getAttribute('data-test-id');
  if (testId) {
    return `[data-test-id="${CSS.escape(testId)}"]`;
  }

  const parts: string[] = [];
  let cur: Element | null = el;
  while (cur && cur.nodeType === Node.ELEMENT_NODE && cur.tagName.toLowerCase() !== 'html') {
    let seg = cur.tagName.toLowerCase();
    if (cur.id) {
      parts.unshift(`#${CSS.escape(cur.id)}`);
      break;
    }
    const parent: Element | null = cur.parentElement;
    if (parent) {
      const sameTagSiblings = Array.from(parent.children).filter((c) => c.tagName === cur!.tagName);
      if (sameTagSiblings.length > 1) {
        seg += `:nth-of-type(${sameTagSiblings.indexOf(cur) + 1})`;
      }
    }
    parts.unshift(seg);
    const candidate = parts.join(' > ');
    try {
      if (document.querySelectorAll(candidate).length === 1) {
        return candidate;
      }
    } catch {
      // Continue building path
    }
    cur = parent;
  }
  return parts.join(' > ');
}

function extractElementText(el: Element): string {
  const inputVal = (el as HTMLInputElement).value;
  const raw = el.textContent || inputVal || el.getAttribute('aria-label') || '';
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  return cleaned.length <= 80 ? cleaned : '';
}

function startElementPicker(): void {
  const HOST_ID = 'super-god-auto-login-picker';
  document.getElementById(HOST_ID)?.remove();

  const host = document.createElement('div');
  host.id = HOST_ID;
  host.style.cssText =
    'all: initial; position: fixed; inset: 0; z-index: 2147483647; cursor: crosshair; user-select: none;';
  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = `
    .shield { position: fixed; inset: 0; background: transparent; cursor: crosshair; }
    .highlight {
      position: fixed; pointer-events: none; border: 2px solid #06b6d4;
      background: rgba(6, 182, 212, 0.14); border-radius: 4px; display: none;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4);
    }
    .banner {
      position: fixed; top: 14px; left: 50%; transform: translateX(-50%);
      background: #0b111b; color: #67e8f9; border: 1px solid rgba(6, 182, 212, 0.5);
      border-radius: 8px; padding: 6px 14px; font-family: -apple-system, sans-serif;
      font-size: 12px; font-weight: 500; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.55);
      pointer-events: none; max-width: 80vw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
  `;
  shadow.appendChild(style);

  const shield = document.createElement('div');
  shield.className = 'shield';
  const highlight = document.createElement('div');
  highlight.className = 'highlight';
  const banner = document.createElement('div');
  banner.className = 'banner';
  banner.textContent = 'Hover & click target button (Esc to cancel)';

  shadow.appendChild(shield);
  shadow.appendChild(highlight);
  shadow.appendChild(banner);
  (document.body || document.documentElement).appendChild(host);

  let hoveredEl: Element | null = null;

  const stopAll = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
  };

  const cleanup = () => {
    window.removeEventListener('keydown', onKeyDown, true);
    host.remove();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      stopAll(e);
      cleanup();
    }
  };
  window.addEventListener('keydown', onKeyDown, true);

  shield.addEventListener('mousemove', (e) => {
    host.style.pointerEvents = 'none';
    const el = document.elementFromPoint(e.clientX, e.clientY);
    host.style.pointerEvents = 'auto';

    if (!el || el === document.documentElement || el === document.body) {
      hoveredEl = null;
      highlight.style.display = 'none';
      banner.textContent = 'Hover & click target button (Esc to cancel)';
      return;
    }

    hoveredEl = el;
    const rect = el.getBoundingClientRect();
    highlight.style.display = 'block';
    highlight.style.left = `${rect.left}px`;
    highlight.style.top = `${rect.top}px`;
    highlight.style.width = `${rect.width}px`;
    highlight.style.height = `${rect.height}px`;

    const preview = extractElementText(el);
    banner.textContent = preview
      ? `<${el.tagName.toLowerCase()}> "${preview}" (Click to pick, Esc to cancel)`
      : `<${el.tagName.toLowerCase()}> (Click to pick, Esc to cancel)`;
  });

  for (const evt of ['pointerdown', 'mousedown', 'mouseup', 'contextmenu'] as const) {
    shield.addEventListener(evt, stopAll, true);
  }

  shield.addEventListener(
    'click',
    (e) => {
      stopAll(e);
      const target = hoveredEl;
      cleanup();
      if (!target) return;

      const text = extractElementText(target);
      const selector = buildUniqueSelector(target);
      void chrome.runtime.sendMessage({ type: 'AUTO_LOGIN_PICKED', text, selector });
    },
    true,
  );
}

if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
  chrome.runtime.onMessage.addListener((message: ContentMessage, _sender, sendResponse) => {
    if (message?.type === 'AUTO_LOGIN_PROBE') {
      sendResponse(
        probeRuleTargetInPage(
          message.textPatterns,
          message.customSelector,
          message.skipIfPasswordVisible,
          message.fields,
        ),
      );
      return false;
    }

    if (message?.type === 'AUTO_LOGIN_DOM_CLICK') {
      const el = document.elementFromPoint(message.x, message.y) as HTMLElement | null;
      if (el) {
        el.dispatchEvent(
          new MouseEvent('mousedown', { bubbles: true, cancelable: true, clientX: message.x, clientY: message.y }),
        );
        el.dispatchEvent(
          new MouseEvent('mouseup', { bubbles: true, cancelable: true, clientX: message.x, clientY: message.y }),
        );
        el.click();
        sendResponse({ ok: true });
      } else {
        sendResponse({ ok: false });
      }
      return false;
    }

    if (message?.type === 'AUTO_LOGIN_START_PICKER') {
      startElementPicker();
      sendResponse({ ok: true });
      return false;
    }

    return false;
  });
}

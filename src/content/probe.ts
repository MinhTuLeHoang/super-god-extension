import type { AutoLoginField } from '@/features/auto-login/types';

export interface ProbeResult {
  found: boolean;
  stop?: boolean;
  label?: string;
  filledLabels?: string[];
  x?: number;
  y?: number;
  reason?: string;
}

export function probeRuleTargetInPage(
  textPatterns: string[],
  customSelector: string,
  skipIfPasswordVisible: boolean,
  fields: AutoLoginField[],
): ProbeResult {
  if (skipIfPasswordVisible) {
    const pwdInput = document.querySelector('input[type="password"]:not(.moveOffScreen)');
    if (pwdInput && (pwdInput as HTMLElement).offsetParent !== null) {
      return { found: false, stop: true, reason: 'Password screen detected' };
    }
    const errEl = document.querySelector('#usernameError, #passwordError, .alert-error');
    if (errEl && (errEl as HTMLElement).offsetParent !== null) {
      return { found: false, stop: true, reason: 'Error screen detected' };
    }
  }

  const isVisible = (el: Element): boolean => {
    const htmlEl = el as HTMLElement;
    if (htmlEl.offsetParent === null && getComputedStyle(htmlEl).position !== 'fixed') {
      return false;
    }
    const rect = htmlEl.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  const isDisabled = (el: Element): boolean => {
    return (
      (el as HTMLButtonElement).disabled === true ||
      el.getAttribute('aria-disabled') === 'true'
    );
  };

  const getLabel = (el: Element): string => {
    const inputVal = (el as HTMLInputElement).value;
    const text =
      el.textContent ||
      inputVal ||
      el.getAttribute('aria-label') ||
      el.getAttribute('data-test-id') ||
      '';
    return text.replace(/\s+/g, ' ').trim();
  };

  const findInput = (matchStr: string): HTMLInputElement | HTMLTextAreaElement | null => {
    const q = matchStr.trim();
    if (!q) return null;

    if (/^[#.[a-z]/i.test(q) && (q.startsWith('#') || q.startsWith('.') || q.startsWith('[') || q.includes('>'))) {
      try {
        const direct = document.querySelector(q);
        if (direct && isVisible(direct) && !isDisabled(direct)) {
          return direct as HTMLInputElement;
        }
      } catch {
        // Fallback to attribute/label matching
      }
    }

    const lowerQ = q.toLowerCase();
    const inputs = Array.from(document.querySelectorAll('input, textarea')).filter(
      (el) => isVisible(el) && !isDisabled(el) && (el as HTMLInputElement).type !== 'hidden',
    ) as (HTMLInputElement | HTMLTextAreaElement)[];

    const getFieldTexts = (el: HTMLInputElement | HTMLTextAreaElement): string[] => {
      const texts: string[] = [
        el.placeholder || '',
        el.name || '',
        el.id || '',
        el.getAttribute('aria-label') || '',
      ];
      if (el.id) {
        const forLabel = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (forLabel?.textContent) texts.push(forLabel.textContent);
      }
      const parentLabel = el.closest('label');
      if (parentLabel?.textContent) texts.push(parentLabel.textContent);
      const prevEl = el.previousElementSibling;
      if (prevEl?.textContent) texts.push(prevEl.textContent);
      return texts.map((t) => t.replace(/\s+/g, ' ').trim().toLowerCase()).filter(Boolean);
    };

    for (const el of inputs) {
      if (getFieldTexts(el).some((t) => t === lowerQ)) return el;
    }
    for (const el of inputs) {
      if (getFieldTexts(el).some((t) => t.includes(lowerQ))) return el;
    }
    return null;
  };

  const setInputValue = (el: HTMLInputElement | HTMLTextAreaElement, value: string): void => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    el.focus();
    if (nativeSetter) {
      nativeSetter.call(el, value);
    } else {
      el.value = value;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
  };

  const findTarget = (): HTMLElement | null => {
    if (customSelector && customSelector.trim()) {
      const el = document.querySelector(customSelector.trim());
      if (el && isVisible(el) && !isDisabled(el)) {
        return el as HTMLElement;
      }
    }

    const normalizedPatterns = textPatterns.map((p) => p.trim().toLowerCase()).filter(Boolean);
    if (normalizedPatterns.length === 0) return null;

    const candidates = Array.from(
      document.querySelectorAll(
        'button, a, [role="button"], input[type="submit"], input[type="button"], [data-test-id]',
      ),
    ).filter((el) => isVisible(el) && !isDisabled(el) && !el.closest('#otherTile'));

    const exactMatches: HTMLElement[] = [];
    const partialMatches: HTMLElement[] = [];

    for (const pattern of normalizedPatterns) {
      for (const el of candidates) {
        const testId = (el.getAttribute('data-test-id') || '').toLowerCase();
        const label = getLabel(el).toLowerCase();
        if (label === pattern || testId === pattern) {
          exactMatches.push(el as HTMLElement);
        } else if (label.includes(pattern) || testId.includes(pattern)) {
          partialMatches.push(el as HTMLElement);
        }
      }
    }

    const pool = exactMatches.length > 0 ? exactMatches : partialMatches;
    if (pool.length > 0) {
      const signedInPreferred = pool.find((el) => (el.textContent || '').toLowerCase().includes('signed in'));
      return signedInPreferred ?? pool[0];
    }

    // Fallback: non-semantic clickable elements (e.g. <span>, <div data-url>, <div onclick>)
    const textElements = Array.from(document.querySelectorAll('span, div, p, li')).filter(
      (el) =>
        isVisible(el) &&
        !isDisabled(el) &&
        !el.closest('#otherTile') &&
        el.children.length <= 1 &&
        getLabel(el).length > 0 &&
        getLabel(el).length <= 80,
    );

    for (const pattern of normalizedPatterns) {
      const exact = textElements.find((el) => getLabel(el).toLowerCase() === pattern);
      if (exact) return exact as HTMLElement;
    }
    for (const pattern of normalizedPatterns) {
      const partial = textElements.find((el) => getLabel(el).toLowerCase().includes(pattern));
      if (partial) return partial as HTMLElement;
    }

    return null;
  };

  const resolvedFields: { el: HTMLInputElement | HTMLTextAreaElement; value: string; label: string }[] = [];
  for (const field of fields) {
    if (!field.match.trim()) continue;
    const inputEl = findInput(field.match);
    if (!inputEl) {
      return { found: false };
    }
    const displayLabel = (inputEl.placeholder || '').trim() || field.match.trim();
    resolvedFields.push({ el: inputEl, value: field.value, label: displayLabel });
  }

  const target = findTarget();
  if (!target) {
    return { found: false };
  }

  for (const item of resolvedFields) {
    setInputValue(item.el, item.value);
  }

  target.scrollIntoView({ block: 'center', inline: 'center' });
  const rect = target.getBoundingClientRect();
  return {
    found: true,
    label: getLabel(target),
    filledLabels: resolvedFields.map((r) => r.label),
    x: Math.round(rect.left + rect.width / 2),
    y: Math.round(rect.top + rect.height / 2),
  };
}

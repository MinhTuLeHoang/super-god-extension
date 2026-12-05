import {
  AUTO_LOGIN_CONFIG_KEY,
  AUTO_LOGIN_LOGS_KEY,
  DEFAULT_AUTO_LOGIN_CONFIG,
  DEFAULT_MICROSOFT_RULE,
  DEFAULT_TEXT_PATTERNS,
  matchUrlPattern,
  type AutoLoginConfig,
  type AutoLoginField,
  type AutoLoginLog,
  type AutoLoginRule,
} from '@/features/auto-login/types';
import { detachDebugger, dispatchCdpClick } from './cdpClick';

interface ActiveAutoLoginFlow {
  rootRuleId: string;
  rootRuleName: string;
  postLoginLandedPattern?: string;
  postLoginRedirectUrl?: string;
  expiresAt: number;
  handledChainedRuleIds: string[];
  postLoginHandled: boolean;
}

interface ProbeResult {
  found: boolean;
  stop?: boolean;
  label?: string;
  filledLabels?: string[];
  x?: number;
  y?: number;
  reason?: string;
}

const SESSION_FLOWS_KEY = 'autoLogin:activeFlows';
const SESSION_COOLDOWNS_KEY = 'autoLogin:cooldowns';
const FLOW_TTL_MS = 90_000;
const MAX_LOGS = 20;

export function ensureDefaultMicrosoftRule(rules: AutoLoginRule[]): AutoLoginRule[] {
  const hasMsRule = rules.some((r) => r.id === DEFAULT_MICROSOFT_RULE.id || r.urlPattern.includes('login.microsoftonline.com'));
  if (!hasMsRule) return [...rules, DEFAULT_MICROSOFT_RULE];
  return rules.map((r) =>
    r.id === DEFAULT_MICROSOFT_RULE.id && r.skipIfPasswordVisible === undefined
      ? { ...r, skipIfPasswordVisible: true }
      : r,
  );
}

async function getConfig(): Promise<AutoLoginConfig> {
  try {
    const res = await chrome.storage.local.get(AUTO_LOGIN_CONFIG_KEY);
    const saved = res[AUTO_LOGIN_CONFIG_KEY] as Partial<AutoLoginConfig> | undefined;
    if (!saved) return DEFAULT_AUTO_LOGIN_CONFIG;
    return {
      enabled: saved.enabled ?? DEFAULT_AUTO_LOGIN_CONFIG.enabled,
      accountDomains:
        Array.isArray(saved.accountDomains) && saved.accountDomains.length > 0
          ? saved.accountDomains
          : DEFAULT_AUTO_LOGIN_CONFIG.accountDomains,
      cooldownMs: typeof saved.cooldownMs === 'number' ? saved.cooldownMs : DEFAULT_AUTO_LOGIN_CONFIG.cooldownMs,
      maxWaitMs: typeof saved.maxWaitMs === 'number' ? saved.maxWaitMs : DEFAULT_AUTO_LOGIN_CONFIG.maxWaitMs,
      rules: Array.isArray(saved.rules) ? ensureDefaultMicrosoftRule(saved.rules) : DEFAULT_AUTO_LOGIN_CONFIG.rules,
    };
  } catch {
    return DEFAULT_AUTO_LOGIN_CONFIG;
  }
}

async function appendLog(entry: AutoLoginLog): Promise<void> {
  try {
    const res = await chrome.storage.local.get(AUTO_LOGIN_LOGS_KEY);
    const existing = Array.isArray(res[AUTO_LOGIN_LOGS_KEY]) ? (res[AUTO_LOGIN_LOGS_KEY] as AutoLoginLog[]) : [];
    const next = [entry, ...existing].slice(0, MAX_LOGS);
    await chrome.storage.local.set({ [AUTO_LOGIN_LOGS_KEY]: next });
  } catch {
    // Non-fatal
  }
}

async function getSessionMap<T>(key: string): Promise<Record<string, T>> {
  try {
    const res = await chrome.storage.session.get(key);
    return (res[key] as Record<string, T> | undefined) ?? {};
  } catch {
    return {};
  }
}

async function setSessionMap<T>(key: string, map: Record<string, T>): Promise<void> {
  try {
    await chrome.storage.session.set({ [key]: map });
  } catch {
    // Non-fatal
  }
}

/**
 * Unified synchronous DOM probe injected into any matched page.
 * Searches by custom CSS selector or keyword list and returns viewport coordinates for CDP click.
 */
function probeRuleTargetInPage(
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
    if (pool.length === 0) return null;

    const signedInPreferred = pool.find((el) => (el.textContent || '').toLowerCase().includes('signed in'));
    return signedInPreferred ?? pool[0];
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

async function pollTabUntilFound<TArgs extends unknown[]>(
  tabId: number,
  expectedRule: AutoLoginRule,
  func: (...args: TArgs) => ProbeResult,
  args: TArgs,
  maxWaitMs: number,
): Promise<ProbeResult> {
  const POLL_INTERVAL_MS = 500;
  const deadline = Date.now() + Math.max(1000, maxWaitMs);

  while (true) {
    try {
      const tab = await chrome.tabs.get(tabId);
      if (!tab.url || !/^https?:\/\//i.test(tab.url) || !matchUrlPattern(tab.url, expectedRule.urlPattern)) {
        return { found: false, stop: true, reason: 'Tab navigated away from rule URL' };
      }
    } catch {
      return { found: false, stop: true, reason: 'Tab closed' };
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func: func as unknown as () => void,
      args,
    } as chrome.scripting.ScriptInjection);
    const res = (results?.[0]?.result as ProbeResult | undefined) ?? { found: false };

    if (res.found || res.stop) {
      return res;
    }
    if (Date.now() >= deadline) {
      return { found: false, reason: `Target not found within ${Math.round(maxWaitMs / 1000)}s` };
    }
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
  }
}

async function performTrustedClick(tabId: number, x: number, y: number): Promise<void> {
  try {
    await dispatchCdpClick(tabId, x, y);
  } finally {
    await detachDebugger(tabId);
  }
}

async function handlePostLoginRedirect(tabId: number, url: string): Promise<boolean> {
  const flows = await getSessionMap<ActiveAutoLoginFlow>(SESSION_FLOWS_KEY);
  const key = String(tabId);
  const flow = flows[key];

  if (
    !flow ||
    flow.expiresAt < Date.now() ||
    flow.postLoginHandled ||
    !flow.postLoginRedirectUrl?.trim()
  ) {
    return false;
  }

  const targetUrl = flow.postLoginRedirectUrl.trim();
  if (url === targetUrl) return false;

  const landedPattern = flow.postLoginLandedPattern?.trim();
  const matchesLanded = landedPattern ? matchUrlPattern(url, landedPattern) : false;
  if (!matchesLanded) return false;

  flows[key] = { ...flow, postLoginHandled: true };
  await setSessionMap(SESSION_FLOWS_KEY, flows);

  await chrome.tabs.update(tabId, { url: targetUrl });
  await appendLog({
    timestamp: Date.now(),
    ruleName: flow.rootRuleName,
    step: 'post-login-redirect',
    detail: `Redirected to ${targetUrl}`,
  });
  return true;
}

async function executeMatchedRule(
  tabId: number,
  url: string,
  rule: AutoLoginRule,
  config: AutoLoginConfig,
  bypassCooldown: boolean,
): Promise<boolean> {
  const flows = await getSessionMap<ActiveAutoLoginFlow>(SESSION_FLOWS_KEY);
  const tabKey = String(tabId);
  const existingFlow = flows[tabKey];
  const hasValidFlow = Boolean(existingFlow && existingFlow.expiresAt > Date.now());

  if (rule.onlyWhenChained) {
    if (!bypassCooldown && (!hasValidFlow || existingFlow.handledChainedRuleIds.includes(rule.id))) {
      return false;
    }
  } else {
    const now = Date.now();
    const cooldowns = await getSessionMap<number>(SESSION_COOLDOWNS_KEY);
    const cooldownKey = `${tabId}:${rule.id}`;
    const lastRun = cooldowns[cooldownKey] ?? 0;

    if (!bypassCooldown && now - lastRun < config.cooldownMs) {
      return false;
    }

    cooldowns[cooldownKey] = now;
    await setSessionMap(SESSION_COOLDOWNS_KEY, cooldowns);
  }

  const patterns =
    rule.textPatterns.length > 0
      ? rule.textPatterns
      : rule.onlyWhenChained
        ? config.accountDomains
        : DEFAULT_TEXT_PATTERNS;

  try {
    const cleanFields = (rule.fields ?? []).filter((f) => f.match.trim().length > 0);
    const outcome = await pollTabUntilFound(
      tabId,
      rule,
      probeRuleTargetInPage,
      [patterns, rule.customSelector ?? '', Boolean(rule.skipIfPasswordVisible), cleanFields],
      config.maxWaitMs,
    );

    if (outcome.found && typeof outcome.x === 'number' && typeof outcome.y === 'number') {
      const latestFlows = await getSessionMap<ActiveAutoLoginFlow>(SESSION_FLOWS_KEY);
      if (rule.onlyWhenChained && latestFlows[tabKey]) {
        latestFlows[tabKey] = {
          ...latestFlows[tabKey],
          handledChainedRuleIds: [...latestFlows[tabKey].handledChainedRuleIds, rule.id],
        };
      } else {
        latestFlows[tabKey] = {
          rootRuleId: rule.id,
          rootRuleName: rule.name,
          postLoginLandedPattern: rule.postLoginLandedPattern,
          postLoginRedirectUrl: rule.postLoginRedirectUrl,
          expiresAt: Date.now() + FLOW_TTL_MS,
          handledChainedRuleIds: [],
          postLoginHandled: false,
        };
      }
      await setSessionMap(SESSION_FLOWS_KEY, latestFlows);

      if (outcome.filledLabels && outcome.filledLabels.length > 0) {
        await appendLog({
          timestamp: Date.now(),
          ruleName: rule.name,
          step: 'fields-filled',
          detail: `Filled: ${outcome.filledLabels.join(', ')}`,
        });
        // Non-blocking delay in Service Worker so React/Vue form state & validation settle before click
        await new Promise((r) => setTimeout(r, 350));
      }

      await performTrustedClick(tabId, outcome.x, outcome.y);
      await appendLog({
        timestamp: Date.now(),
        ruleName: rule.name,
        step: 'rule-clicked',
        detail: `CDP clicked "${outcome.label ?? patterns[0] ?? 'target'}" at (${outcome.x}, ${outcome.y})`,
      });
      return true;
    }

    await appendLog({
      timestamp: Date.now(),
      ruleName: rule.name,
      step: 'skipped',
      detail: outcome.reason ?? `No match for "${patterns.join(', ')}" on ${url}`,
    });
    return false;
  } catch (err) {
    await appendLog({
      timestamp: Date.now(),
      ruleName: rule.name,
      step: 'error',
      detail: err instanceof Error ? err.message : 'Missing host permission or script error',
    });
    return false;
  }
}

export async function runAutoLoginForTab(
  tabId: number,
  url: string,
  bypassCooldown = false,
): Promise<{ ok: boolean; message: string }> {
  const config = await getConfig();
  if (!config.enabled) {
    return { ok: false, message: 'Auto Login is paused' };
  }

  const matchedRule = config.rules.find((r) => r.enabled && matchUrlPattern(url, r.urlPattern));
  if (!matchedRule) {
    if (bypassCooldown) {
      await appendLog({
        timestamp: Date.now(),
        ruleName: 'Manual Test',
        step: 'skipped',
        detail: `No enabled rule matched: ${url}`,
      });
    }
    return { ok: false, message: 'Current URL does not match any enabled rule' };
  }

  await executeMatchedRule(tabId, url, matchedRule, config, bypassCooldown);
  return { ok: true, message: `Ran rule: ${matchedRule.name}` };
}

function dispatchNavigationEvent(tabId: number, url: string): void {
  if (!url || !/^https?:\/\//i.test(url)) return;
  void (async () => {
    const config = await getConfig();
    if (!config.enabled) return;

    const redirected = await handlePostLoginRedirect(tabId, url);
    if (redirected) return;

    for (const rule of config.rules) {
      if (!rule.enabled || !matchUrlPattern(url, rule.urlPattern)) continue;
      await executeMatchedRule(tabId, url, rule, config, false);
      break;
    }
  })();
}

export function initAutoLoginListeners(): void {
  chrome.webNavigation.onDOMContentLoaded.addListener((details) => {
    if (details.frameId !== 0) return;
    dispatchNavigationEvent(details.tabId, details.url);
  });

  chrome.webNavigation.onHistoryStateUpdated.addListener((details) => {
    if (details.frameId !== 0) return;
    dispatchNavigationEvent(details.tabId, details.url);
  });

  // Inherit active flow if a configured tool opens OAuth in a popup tab
  chrome.tabs.onCreated.addListener((tab) => {
    if (tab.id == null || tab.openerTabId == null) return;
    void (async () => {
      const flows = await getSessionMap<ActiveAutoLoginFlow>(SESSION_FLOWS_KEY);
      const parentFlow = flows[String(tab.openerTabId)];
      if (!parentFlow || parentFlow.expiresAt < Date.now()) {
        return;
      }
      flows[String(tab.id)] = { ...parentFlow };
      await setSessionMap(SESSION_FLOWS_KEY, flows);
    })();
  });

  chrome.tabs.onRemoved.addListener((tabId) => {
    void (async () => {
      const flows = await getSessionMap<ActiveAutoLoginFlow>(SESSION_FLOWS_KEY);
      if (flows[String(tabId)]) {
        delete flows[String(tabId)];
        await setSessionMap(SESSION_FLOWS_KEY, flows);
      }
    })();
  });
}

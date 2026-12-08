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
import type { ProbeResult } from '@/content/probe';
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

async function probeOnce(
  tabId: number,
  textPatterns: string[],
  customSelector: string,
  skipIfPasswordVisible: boolean,
  fields: AutoLoginField[],
): Promise<ProbeResult> {
  const payload = {
    type: 'AUTO_LOGIN_PROBE',
    textPatterns,
    customSelector,
    skipIfPasswordVisible,
    fields,
  };

  try {
    const res = (await chrome.tabs.sendMessage(tabId, payload, { frameId: 0 })) as ProbeResult | undefined;
    if (res) return res;
  } catch {
    // Content script not injected yet (e.g. optional domain) — inject file on demand, then message
    await chrome.scripting.executeScript({
      target: { tabId, frameIds: [0] },
      files: ['autoLoginContent.js'],
    });
    const res = (await chrome.tabs.sendMessage(tabId, payload, { frameId: 0 })) as ProbeResult | undefined;
    if (res) return res;
  }

  return { found: false };
}

async function pollTabUntilFound(
  tabId: number,
  expectedRule: AutoLoginRule,
  textPatterns: string[],
  customSelector: string,
  skipIfPasswordVisible: boolean,
  fields: AutoLoginField[],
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

    const res = await probeOnce(tabId, textPatterns, customSelector, skipIfPasswordVisible, fields);
    if (res.found || res.stop) {
      return res;
    }
    if (Date.now() >= deadline) {
      return { found: false, reason: `Target not found within ${Math.round(maxWaitMs / 1000)}s` };
    }
    await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
  }
}

async function performTrustedClick(tabId: number, x: number, y: number): Promise<'cdp' | 'dom'> {
  try {
    await dispatchCdpClick(tabId, x, y);
    return 'cdp';
  } catch {
    // Fallback to content-script DOM click if debugger attach is blocked on this tab
    await chrome.tabs.sendMessage(tabId, { type: 'AUTO_LOGIN_DOM_CLICK', x, y }, { frameId: 0 });
    return 'dom';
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
      patterns,
      rule.customSelector ?? '',
      Boolean(rule.skipIfPasswordVisible),
      cleanFields,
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

      const clickMode = await performTrustedClick(tabId, outcome.x, outcome.y);
      await appendLog({
        timestamp: Date.now(),
        ruleName: rule.name,
        step: 'rule-clicked',
        detail: `${clickMode === 'cdp' ? 'CDP' : 'DOM'} clicked "${outcome.label ?? patterns[0] ?? 'target'}" at (${outcome.x}, ${outcome.y})`,
      });

      // Post-click verification & retry for SSR/Next.js pages where HTML renders before JS hydrates
      const verifyDeadline = Date.now() + Math.min(config.maxWaitMs, 10000);
      while (Date.now() < verifyDeadline) {
        await new Promise((r) => setTimeout(r, 800));
        let tab: chrome.tabs.Tab;
        try {
          tab = await chrome.tabs.get(tabId);
        } catch {
          break;
        }
        if (tab.url !== url || tab.status === 'loading') {
          break;
        }
        const check = await probeOnce(
          tabId,
          patterns,
          rule.customSelector ?? '',
          Boolean(rule.skipIfPasswordVisible),
          cleanFields,
        );
        if (!check.found || typeof check.x !== 'number' || typeof check.y !== 'number') {
          break;
        }
        const retryMode = await performTrustedClick(tabId, check.x, check.y);
        await appendLog({
          timestamp: Date.now(),
          ruleName: rule.name,
          step: 'rule-clicked',
          detail: `Retry ${retryMode === 'cdp' ? 'CDP' : 'DOM'} clicked "${check.label ?? patterns[0] ?? 'target'}" at (${check.x}, ${check.y})`,
        });
      }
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
    let tabInfo = '';
    try {
      const t = await chrome.tabs.get(tabId);
      const frames = await chrome.webNavigation.getAllFrames({ tabId }).catch(() => []);
      const frameList = (frames ?? []).map((f) => `f${f.frameId}:${f.url.slice(0, 45)}`);
      const frameNote = frameList.length > 0 ? ` | frames=[${frameList.join(', ')}]` : '';
      tabInfo = ` (tab ${tabId}: ${t.url ?? 'unknown'}${frameNote})`;
    } catch {
      tabInfo = ` (tab ${tabId})`;
    }
    await appendLog({
      timestamp: Date.now(),
      ruleName: rule.name,
      step: 'error',
      detail: `${err instanceof Error ? err.message : 'Missing host permission or script error'}${tabInfo}`,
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

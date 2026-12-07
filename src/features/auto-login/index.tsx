import { For, Index, Show, createMemo, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import { createFeatureStorage } from '@/platform/storage';
import { sendSwMessage } from '@/platform/messaging';
import { closeShellSurface } from '@/platform/closeSurface';
import { createWorkerClient } from '@/platform/compute/worker-client';
import { useEscapeKey } from '@/platform/useEscapeKey';
import { ConfirmButton } from '@/components/ConfirmButton';
import { EmptyState } from '@/components/EmptyState';
import { Tooltip, type TooltipPosition, computeTooltipPosition } from '@/components/Tooltip';
import { getLocalAssetUrl } from '@/features/ocr/assets';
import type { CropRect } from '@/features/ocr/ocrUtils';
import type { VieSvtrWorkerRequest, VieSvtrWorkerResponse } from '@/features/ocr/viesvtr.worker';
import {
  AUTO_LOGIN_LOGS_KEY,
  DEFAULT_AUTO_LOGIN_CONFIG,
  DEFAULT_MICROSOFT_RULE,
  DEFAULT_TEXT_PATTERNS,
  buildExportPayload,
  extractOriginPattern,
  isDuplicateRule,
  parseImportPayload,
  type AutoLoginConfig,
  type AutoLoginField,
  type AutoLoginLog,
  type AutoLoginRule,
} from './types';

const storage = createFeatureStorage('auto-login');

type SubTab = 'rules' | 'settings';

interface RuleEditorDraft {
  editingId: string;
  name: string;
  urlPattern: string;
  textPatterns: string;
  fields: AutoLoginField[];
  customSelector: string;
  onlyWhenChained: boolean;
  skipIfPasswordVisible: boolean;
  postLoginLanded: string;
  postLoginRedirect: string;
}

interface PendingPickResult {
  text: string;
  selector: string;
}

interface PendingOcrCapture {
  dataUrl: string;
  rect: CropRect;
}

export default function AutoLoginFeature(props: FeatureViewProps) {
  const [config, setConfig] = createSignal<AutoLoginConfig>(DEFAULT_AUTO_LOGIN_CONFIG);
  const [logs, setLogs] = createSignal<AutoLoginLog[]>([]);
  const [subTab, setSubTab] = createSignal<SubTab>('rules');

  // Editor state: null = list view, 'new' = creating, or rule.id = editing
  const [editingId, setEditingId] = createSignal<string | null>(null);
  const [nameInput, setNameInput] = createSignal('');
  const [urlPatternInput, setUrlPatternInput] = createSignal('');
  const [textPatternsInput, setTextPatternsInput] = createSignal('');
  const [customSelectorInput, setCustomSelectorInput] = createSignal('');
  const [fieldsInput, setFieldsInput] = createSignal<AutoLoginField[]>([]);
  const [onlyWhenChainedInput, setOnlyWhenChainedInput] = createSignal(false);
  const [skipIfPasswordInput, setSkipIfPasswordInput] = createSignal(false);
  const [postLoginLandedInput, setPostLoginLandedInput] = createSignal('');
  const [postLoginRedirectInput, setPostLoginRedirectInput] = createSignal('');

  // Global settings inputs
  const [domainsInput, setDomainsInput] = createSignal('');
  const [cooldownSecInput, setCooldownSecInput] = createSignal('15');
  const [maxWaitSecInput, setMaxWaitSecInput] = createSignal('10');
  const [runningTest, setRunningTest] = createSignal(false);
  const [ocrBusy, setOcrBusy] = createSignal(false);
  const [tooltipText, setTooltipText] = createSignal<string | null>(null);
  const [tooltipPos, setTooltipPos] = createSignal<TooltipPosition>({ x: 0, arrowX: 0, align: 'center' });
  const [fieldsTooltipText, setFieldsTooltipText] = createSignal<string | null>(null);
  const [fieldsTooltipPos, setFieldsTooltipPos] = createSignal<TooltipPosition>({ x: 0, arrowX: 0, align: 'center' });
  const [ioMenu, setIoMenu] = createSignal<'import' | 'export' | null>(null);
  let settingsRowRef: HTMLDivElement | undefined;
  let fieldsBoxRef: HTMLDivElement | undefined;
  let importFileRef: HTMLInputElement | undefined;

  const showHelpTooltip = (text: string, target: HTMLElement) => {
    if (!settingsRowRef) return;
    setTooltipPos(computeTooltipPosition(settingsRowRef, target));
    setTooltipText(text);
  };

  const showFieldsTooltip = (text: string, target: HTMLElement) => {
    if (!fieldsBoxRef) return;
    setFieldsTooltipPos(computeTooltipPosition(fieldsBoxRef, target));
    setFieldsTooltipText(text);
  };

  useEscapeKey(() => {
    if (editingId() !== null) {
      setEditingId(null);
    } else {
      props.onBack();
    }
  });

  const saveEditorDraft = async () => {
    const draft: RuleEditorDraft = {
      editingId: editingId() ?? 'new',
      name: nameInput(),
      urlPattern: urlPatternInput(),
      textPatterns: textPatternsInput(),
      fields: fieldsInput(),
      customSelector: customSelectorInput(),
      onlyWhenChained: onlyWhenChainedInput(),
      skipIfPasswordVisible: skipIfPasswordInput(),
      postLoginLanded: postLoginLandedInput(),
      postLoginRedirect: postLoginRedirectInput(),
    };
    await storage.set('pendingDraft', draft);
  };

  const restoreEditorDraft = (draft: RuleEditorDraft) => {
    setEditingId(draft.editingId);
    setNameInput(draft.name);
    setUrlPatternInput(draft.urlPattern);
    setTextPatternsInput(draft.textPatterns);
    setFieldsInput(draft.fields ?? []);
    setCustomSelectorInput(draft.customSelector);
    setOnlyWhenChainedInput(draft.onlyWhenChained);
    setSkipIfPasswordInput(draft.skipIfPasswordVisible);
    setPostLoginLandedInput(draft.postLoginLanded);
    setPostLoginRedirectInput(draft.postLoginRedirect);
  };

  const applyDetectedTargetText = (detectedText: string) => {
    const clean = detectedText.replace(/\s+/g, ' ').trim();
    if (!clean) return;
    const current = textPatternsInput().trim();
    const defaultStr = DEFAULT_TEXT_PATTERNS.join(', ');
    if (!current || current === defaultStr) {
      setTextPatternsInput(clean);
    } else {
      const parts = current.split(',').map((s) => s.trim()).filter(Boolean);
      if (!parts.some((p) => p.toLowerCase() === clean.toLowerCase())) {
        setTextPatternsInput(`${clean}, ${current}`);
      }
    }
  };

  const consumePendingResults = async () => {
    const pick = await storage.get<PendingPickResult | null>('pendingPickResult', null);
    if (pick) {
      const draft = await storage.get<RuleEditorDraft | null>('pendingDraft', null);
      await storage.remove('pendingPickResult');
      await storage.remove('pendingDraft');
      if (draft) restoreEditorDraft(draft);
      if (pick.text) applyDetectedTargetText(pick.text);
      if (pick.selector) setCustomSelectorInput(pick.selector);
      props.onNotify(`Picked: ${pick.text || pick.selector}`, 'success');
      return;
    }

    const ocrCap = await storage.get<PendingOcrCapture | null>('pendingOcrCapture', null);
    if (ocrCap) {
      const draft = await storage.get<RuleEditorDraft | null>('pendingDraft', null);
      await storage.remove('pendingOcrCapture');
      await storage.remove('pendingDraft');
      if (draft) restoreEditorDraft(draft);
      setOcrBusy(true);
      try {
        const worker = createWorkerClient<VieSvtrWorkerRequest, VieSvtrWorkerResponse>(
          () => new Worker(new URL('../ocr/viesvtr.worker.ts', import.meta.url), { type: 'module' }),
          0,
        );
        const res = await worker.run({
          id: Date.now(),
          imageDataUrl: ocrCap.dataUrl,
          cropRect: ocrCap.rect,
          ortWasmPath: getLocalAssetUrl('ort/'),
          paddleModelBaseUrl: getLocalAssetUrl('paddle/'),
          vieSvtrModelUrl: getLocalAssetUrl('viesvtr/viesvtr_v7.onnx'),
        });
        const recognized = (res.text ?? '').replace(/\s+/g, ' ').trim();
        if (recognized) {
          applyDetectedTargetText(recognized);
          props.onNotify(`OCR detected: "${recognized}"`, 'success');
        } else {
          props.onNotify(res.error ?? 'OCR could not read text from region', 'error');
        }
      } catch (err) {
        props.onNotify(err instanceof Error ? err.message : 'OCR failed', 'error');
      } finally {
        setOcrBusy(false);
      }
    }
  };

  onMount(async () => {
    const savedConfig = await storage.get<AutoLoginConfig>('config', DEFAULT_AUTO_LOGIN_CONFIG);
    const rawRules = Array.isArray(savedConfig.rules) ? savedConfig.rules : DEFAULT_AUTO_LOGIN_CONFIG.rules;
    const hasMsRule = rawRules.some(
      (r) => r.id === DEFAULT_MICROSOFT_RULE.id || r.urlPattern.includes('login.microsoftonline.com'),
    );
    const normalized: AutoLoginConfig = {
      enabled: savedConfig.enabled ?? true,
      accountDomains:
        Array.isArray(savedConfig.accountDomains) && savedConfig.accountDomains.length > 0
          ? savedConfig.accountDomains
          : DEFAULT_AUTO_LOGIN_CONFIG.accountDomains,
      cooldownMs: typeof savedConfig.cooldownMs === 'number' ? savedConfig.cooldownMs : 15000,
      maxWaitMs: typeof savedConfig.maxWaitMs === 'number' ? savedConfig.maxWaitMs : 10000,
      rules: (hasMsRule ? rawRules : [...rawRules, DEFAULT_MICROSOFT_RULE]).map((r) =>
        r.id === DEFAULT_MICROSOFT_RULE.id && r.skipIfPasswordVisible === undefined
          ? { ...r, skipIfPasswordVisible: true }
          : r,
      ),
    };
    setConfig(normalized);
    setDomainsInput(normalized.accountDomains.join(', '));
    setCooldownSecInput(String(Math.round(normalized.cooldownMs / 1000)));
    setMaxWaitSecInput(String(Math.round(normalized.maxWaitMs / 1000)));

    const savedLogs = await storage.get<AutoLoginLog[]>('logs', []);
    setLogs(Array.isArray(savedLogs) ? savedLogs : []);

    await consumePendingResults();

    if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
      const listener = (changes: Record<string, chrome.storage.StorageChange>, area: string) => {
        if (area !== 'local') return;
        if (changes[AUTO_LOGIN_LOGS_KEY]) {
          const next = changes[AUTO_LOGIN_LOGS_KEY].newValue;
          setLogs(Array.isArray(next) ? (next as AutoLoginLog[]) : []);
        }
        if (changes['feat:auto-login:pendingPickResult']?.newValue || changes['feat:auto-login:pendingOcrCapture']?.newValue) {
          void consumePendingResults();
        }
      };
      chrome.storage.onChanged.addListener(listener);
      onCleanup(() => chrome.storage.onChanged.removeListener(listener));
    }
  });

  const testCurrentTab = async () => {
    if (runningTest()) return;
    setRunningTest(true);
    try {
      const res = await sendSwMessage({ type: 'EXECUTE_ACTION', actionId: 'auto-login-test' });
      const latestLogs = await storage.get<AutoLoginLog[]>('logs', []);
      setLogs(Array.isArray(latestLogs) ? latestLogs : []);
      props.onNotify(res.message ?? (res.ok ? 'Triggered' : 'Failed'), res.ok ? 'info' : 'error');
    } catch (err) {
      props.onNotify(err instanceof Error ? err.message : 'Failed to run', 'error');
    } finally {
      setRunningTest(false);
    }
  };

  const persistConfig = async (next: AutoLoginConfig) => {
    setConfig(next);
    await storage.set('config', next);
  };

  const sortedRules = createMemo(() =>
    [...config().rules].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })),
  );

  const toggleGlobal = async () => {
    const next = { ...config(), enabled: !config().enabled };
    await persistConfig(next);
    props.onNotify(next.enabled ? 'Auto Login enabled' : 'Auto Login paused', 'info');
  };

  const toggleRule = async (id: string) => {
    const nextRules = config().rules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
    await persistConfig({ ...config(), rules: nextRules });
  };

  const deleteRule = async (id: string) => {
    const nextRules = config().rules.filter((r) => r.id !== id);
    await persistConfig({ ...config(), rules: nextRules });
    props.onNotify('Rule deleted', 'info');
  };

  const openEditor = (rule?: AutoLoginRule, prefillUrl?: string, prefillTitle?: string) => {
    if (rule) {
      setEditingId(rule.id);
      setNameInput(rule.name);
      setUrlPatternInput(rule.urlPattern);
      setTextPatternsInput(rule.textPatterns.join(', '));
      setCustomSelectorInput(rule.customSelector ?? '');
      setFieldsInput((rule.fields ?? []).map((f) => ({ ...f })));
      setOnlyWhenChainedInput(Boolean(rule.onlyWhenChained));
      setSkipIfPasswordInput(Boolean(rule.skipIfPasswordVisible));
      setPostLoginLandedInput(rule.postLoginLandedPattern ?? '');
      setPostLoginRedirectInput(rule.postLoginRedirectUrl ?? '');
    } else {
      setEditingId('new');
      setNameInput(prefillTitle ?? '');
      setUrlPatternInput(prefillUrl ?? '');
      setTextPatternsInput(DEFAULT_TEXT_PATTERNS.join(', '));
      setCustomSelectorInput('');
      setFieldsInput([]);
      setOnlyWhenChainedInput(false);
      setSkipIfPasswordInput(false);
      setPostLoginLandedInput('');
      setPostLoginRedirectInput('');
    }
  };

  const addCurrentTab = async () => {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      const active = tabs[0];
      if (!active?.url || !/^https?:\/\//i.test(active.url)) {
        props.onNotify('Active tab is not an HTTP/HTTPS page', 'error');
        return;
      }
      const parsed = new URL(active.url);
      const suggestedPattern = `${parsed.origin}${parsed.pathname}*`;
      const suggestedName = parsed.hostname.split('.')[0]?.toUpperCase() || parsed.hostname;
      openEditor(undefined, suggestedPattern, active.title?.slice(0, 32) || suggestedName);
    } catch {
      props.onNotify('Cannot read active tab URL', 'error');
    }
  };

  const ensureHostPermission = async (urlPattern: string): Promise<boolean> => {
    const origin = extractOriginPattern(urlPattern);
    if (!origin || typeof chrome === 'undefined' || !chrome.permissions) return true;

    try {
      const alreadyHas = await chrome.permissions.contains({ origins: [origin] });
      if (alreadyHas) return true;
      return await chrome.permissions.request({ origins: [origin] });
    } catch {
      return false;
    }
  };

  const saveRule = async () => {
    const urlPattern = urlPatternInput().trim();
    if (!urlPattern) {
      props.onNotify('URL Pattern is required', 'error');
      return;
    }

    const granted = await ensureHostPermission(urlPattern);
    const parsedTexts = textPatternsInput()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const cleanFields = fieldsInput()
      .map((f) => ({
        match: f.match.trim(),
        value: f.value,
        isSecret: f.isSecret || undefined,
      }))
      .filter((f) => f.match.length > 0);

    const ruleData: AutoLoginRule = {
      id: editingId() === 'new' ? crypto.randomUUID() : (editingId() as string),
      name: nameInput().trim() || urlPattern,
      enabled: true,
      urlPattern,
      textPatterns: parsedTexts.length > 0 ? parsedTexts : [...DEFAULT_TEXT_PATTERNS],
      fields: cleanFields.length > 0 ? cleanFields : undefined,
      customSelector: customSelectorInput().trim() || undefined,
      onlyWhenChained: onlyWhenChainedInput() || undefined,
      skipIfPasswordVisible: skipIfPasswordInput() || undefined,
      postLoginLandedPattern: postLoginLandedInput().trim() || undefined,
      postLoginRedirectUrl: postLoginRedirectInput().trim() || undefined,
    };

    const existing = config().rules;
    const nextRules =
      editingId() === 'new'
        ? [ruleData, ...existing]
        : existing.map((r) => (r.id === ruleData.id ? { ...ruleData, enabled: r.enabled } : r));

    await persistConfig({ ...config(), rules: nextRules });
    setEditingId(null);

    if (granted) {
      props.onNotify('Rule saved & permission ready', 'success');
    } else {
      props.onNotify('Rule saved, but host permission was denied', 'error');
    }
  };

  const addFieldRow = () => {
    setFieldsInput([...fieldsInput(), { match: '', value: '', isSecret: false }]);
  };

  const updateFieldRow = (index: number, patch: Partial<AutoLoginField>) => {
    setFieldsInput(fieldsInput().map((row, idx) => (idx === index ? { ...row, ...patch } : row)));
  };

  const removeFieldRow = (index: number) => {
    setFieldsInput(fieldsInput().filter((_, idx) => idx !== index));
  };

  const detectFieldsFromTab = async () => {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      const active = tabs[0];
      if (!active?.id || !active.url || !/^https?:\/\//i.test(active.url)) {
        props.onNotify('Open an HTTP/HTTPS login page first', 'error');
        return;
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: active.id },
        func: (() => {
          const skipTypes = new Set(['hidden', 'submit', 'button', 'reset', 'checkbox', 'radio', 'file']);
          const inputs = Array.from(document.querySelectorAll('input, textarea')).filter((el) => {
            const htmlEl = el as HTMLElement;
            if (htmlEl.offsetParent === null && getComputedStyle(htmlEl).position !== 'fixed') return false;
            const type = ((el as HTMLInputElement).type || 'text').toLowerCase();
            return !skipTypes.has(type) && !(el as HTMLInputElement).disabled;
          });

          const detected: { match: string; isSecret: boolean }[] = [];
          for (const el of inputs) {
            const input = el as HTMLInputElement | HTMLTextAreaElement;
            let labelText = '';
            if (input.id) {
              labelText = document.querySelector(`label[for="${CSS.escape(input.id)}"]`)?.textContent?.trim() || '';
            }
            if (!labelText) {
              labelText = input.closest('label')?.textContent?.trim() || '';
            }
            const match =
              (input.placeholder || '').trim() ||
              labelText.replace(/\s+/g, ' ').trim() ||
              (input.getAttribute('aria-label') || '').trim() ||
              (input.name || '').trim() ||
              (input.id ? `#${input.id}` : '');

            if (match) {
              detected.push({
                match,
                isSecret: (input as HTMLInputElement).type === 'password',
              });
            }
          }
          return detected;
        }) as unknown as () => void,
      } as chrome.scripting.ScriptInjection);

      const detected = (results?.[0]?.result as { match: string; isSecret: boolean }[] | undefined) ?? [];
      if (detected.length === 0) {
        props.onNotify('No visible input fields found on active tab', 'info');
        return;
      }

      const existing = fieldsInput();
      const merged: AutoLoginField[] = detected.map((d) => {
        const prev = existing.find((e) => e.match.toLowerCase() === d.match.toLowerCase());
        return prev ?? { match: d.match, value: '', isSecret: d.isSecret };
      });
      setFieldsInput(merged);
      props.onNotify(`Detected ${merged.length} input field(s)`, 'success');
    } catch (err) {
      props.onNotify(err instanceof Error ? err.message : 'Cannot inspect active tab (grant permission first)', 'error');
    }
  };

  const startPickTarget = async () => {
    try {
      await saveEditorDraft();
      const res = await sendSwMessage({ type: 'EXECUTE_ACTION', actionId: 'auto-login-pick-start' });
      if (!res.ok) {
        props.onNotify(res.message ?? 'Cannot start element picker', 'error');
        return;
      }
      props.onNotify(res.message ?? 'Click target button on screen', 'info');
      closeShellSurface();
    } catch (err) {
      props.onNotify(err instanceof Error ? err.message : 'Picker failed', 'error');
    }
  };

  const startOcrTarget = async () => {
    try {
      await saveEditorDraft();
      await storage.set('pendingCaptureMode', 'ocr');
      const res = await sendSwMessage({ type: 'EXECUTE_ACTION', actionId: 'ocr-capture-start' });
      if (!res.ok) {
        await storage.remove('pendingCaptureMode');
        props.onNotify(res.message ?? 'Cannot start OCR capture', 'error');
        return;
      }
      props.onNotify(res.message ?? 'Drag region on screen', 'info');
      closeShellSurface();
    } catch (err) {
      await storage.remove('pendingCaptureMode');
      props.onNotify(err instanceof Error ? err.message : 'OCR capture failed', 'error');
    }
  };

  const saveGlobalSettings = async () => {
    const domains = domainsInput()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const sec = Math.max(3, Math.min(120, Number(cooldownSecInput()) || 15));
    const waitSec = Math.max(2, Math.min(60, Number(maxWaitSecInput()) || 10));

    await persistConfig({
      ...config(),
      accountDomains: domains.length > 0 ? domains : DEFAULT_AUTO_LOGIN_CONFIG.accountDomains,
      cooldownMs: sec * 1000,
      maxWaitMs: waitSec * 1000,
    });
    props.onNotify('Settings saved', 'success');
  };

  const getLogStepClass = (step: AutoLoginLog['step']): string => {
    switch (step) {
      case 'error':
        return 'text-rose-400 font-semibold';
      case 'skipped':
        return 'text-amber-300 font-semibold';
      case 'fields-filled':
      case 'post-login-redirect':
        return 'text-emerald-300';
      default:
        return 'text-cyan-300';
    }
  };

  const formatLogLine = (l: AutoLoginLog) =>
    `[${new Date(l.timestamp).toLocaleTimeString()}] ${l.ruleName} [${l.step}] ${l.detail}`;

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      props.onNotify(msg, 'success');
    } catch {
      props.onNotify('Failed to copy logs', 'error');
    }
  };

  const copyLogs = async () => {
    const items = logs();
    if (items.length === 0) return;
    await copyText(items.map(formatLogLine).join('\n'), 'Logs copied to clipboard');
  };

  const clearLogs = async () => {
    setLogs([]);
    await storage.remove('logs');
    props.onNotify('Logs cleared', 'info');
  };

  const downloadRulesJson = (items: AutoLoginRule[], filename: string) => {
    const payload = buildExportPayload(items);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportAllRulesToFile = () => {
    setIoMenu(null);
    const items = sortedRules();
    if (items.length === 0) {
      props.onNotify('No rules to export', 'info');
      return;
    }
    downloadRulesJson(items, 'auto-login-rules.json');
    props.onNotify(`Exported ${items.length} rule(s) to file`, 'success');
  };

  const exportAllRulesToClipboard = async () => {
    setIoMenu(null);
    const items = sortedRules();
    if (items.length === 0) {
      props.onNotify('No rules to export', 'info');
      return;
    }
    const payload = buildExportPayload(items);
    await copyText(JSON.stringify(payload, null, 2), `Copied ${items.length} rule(s) JSON to clipboard`);
  };

  const exportSingleRule = async (rule: AutoLoginRule) => {
    const payload = buildExportPayload([rule]);
    await copyText(JSON.stringify(payload, null, 2), `Copied "${rule.name}" JSON to clipboard`);
  };

  const importFromJsonText = async (text: string) => {
    const parsed = parseImportPayload(text);
    if (!parsed || parsed.length === 0) {
      props.onNotify('Invalid JSON or empty items list', 'error');
      return;
    }

    const existing = config().rules;
    const added: AutoLoginRule[] = [];
    let skippedCount = 0;

    for (const incoming of parsed) {
      const pool = [...existing, ...added];
      if (pool.some((r) => isDuplicateRule(r, incoming))) {
        skippedCount++;
        continue;
      }
      const idConflict = pool.some((r) => r.id === incoming.id);
      added.push(idConflict ? { ...incoming, id: crypto.randomUUID() } : incoming);
    }

    if (added.length === 0) {
      props.onNotify(`All ${skippedCount} rule(s) already exist`, 'info');
      return;
    }

    await persistConfig({ ...config(), rules: [...existing, ...added] });

    for (const rule of added) {
      await ensureHostPermission(rule.urlPattern);
    }

    const summary =
      skippedCount > 0
        ? `Imported ${added.length} rule(s), skipped ${skippedCount} duplicate(s)`
        : `Imported ${added.length} rule(s)`;
    props.onNotify(summary, 'success');
  };

  const importFromClipboard = async () => {
    setIoMenu(null);
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        props.onNotify('Clipboard is empty', 'error');
        return;
      }
      await importFromJsonText(text);
    } catch {
      props.onNotify('Failed to read clipboard', 'error');
    }
  };

  const handleImportFile = async (e: Event & { currentTarget: HTMLInputElement }) => {
    setIoMenu(null);
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      await importFromJsonText(text);
    } catch {
      props.onNotify('Failed to read import file', 'error');
    }
  };

  return (
    <div class="flex h-full flex-col bg-[#0b111b] text-slate-100">
      {/* Top Bar */}
      <div class="flex items-center justify-between border-b border-cyan-500/20 px-4 py-2.5">
        <div class="flex items-center gap-2">
          <Show when={editingId() !== null}>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              class="rounded-md border border-slate-700 bg-slate-800/70 px-2 py-1 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-white"
            >
              ← Back
            </button>
          </Show>
          <span class="text-sm font-semibold tracking-wide text-cyan-300">Auto Login SSO</span>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            disabled={runningTest()}
            onClick={() => void testCurrentTab()}
            class="rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300 hover:bg-cyan-500/20 disabled:opacity-50"
          >
            {runningTest() ? 'Running...' : '▶ Run Now'}
          </button>
          <button
            type="button"
            onClick={() => void toggleGlobal()}
            class={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
              config().enabled
                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-600 bg-slate-800 text-slate-400'
            }`}
          >
            {config().enabled ? '● Active' : '○ Paused'}
          </button>
        </div>
      </div>

      {/* Editor View */}
      <Show when={editingId() !== null}>
        <div class="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
          <div>
            <label class="mb-1 block text-slate-400">Rule Name</label>
            <input
              type="text"
              value={nameInput()}
              onInput={(e) => setNameInput(e.currentTarget.value)}
              placeholder="e.g. CSTool ZaloPay"
              class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label class="mb-1 block text-slate-400">URL Pattern (* wildcard or /regex/i)</label>
            <input
              type="text"
              value={urlPatternInput()}
              onInput={(e) => setUrlPatternInput(e.currentTarget.value)}
              placeholder="*://qc-support.zalopay.vn/*/signin*"
              class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 outline-none focus:border-cyan-400"
            />
          </div>

          <div ref={fieldsBoxRef} class="relative space-y-2 rounded-md border border-slate-800 bg-slate-900/50 p-2.5">
            <Tooltip visible={fieldsTooltipText() !== null} position={fieldsTooltipPos()}>
              <span>{fieldsTooltipText()}</span>
            </Tooltip>
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-medium text-cyan-300/90">1. Auto-Fill Inputs (optional)</span>
              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  onMouseEnter={(e) => showFieldsTooltip('Scan visible inputs on active tab', e.currentTarget)}
                  onMouseLeave={() => setFieldsTooltipText(null)}
                  onClick={() => void detectFieldsFromTab()}
                  class="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 hover:bg-emerald-500/20"
                >
                  🔍 Detect
                </button>
                <button
                  type="button"
                  onClick={addFieldRow}
                  class="rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-300 hover:bg-cyan-500/20"
                >
                  + Add Field
                </button>
              </div>
            </div>
            <Index each={fieldsInput()}>
              {(field, index) => (
                <div class="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={field().match}
                    onInput={(e) => updateFieldRow(index, { match: e.currentTarget.value })}
                    placeholder="Placeholder / Label / CSS"
                    class="w-[44%] rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 outline-none focus:border-cyan-400"
                  />
                  <input
                    type={field().isSecret ? 'password' : 'text'}
                    value={field().value}
                    onInput={(e) => updateFieldRow(index, { value: e.currentTarget.value })}
                    placeholder="Value"
                    class="min-w-0 flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 outline-none focus:border-cyan-400"
                  />
                  <button
                    type="button"
                    onMouseEnter={(e) =>
                      showFieldsTooltip(
                        field().isSecret ? 'Show value (plain text)' : 'Hide value (password mode)',
                        e.currentTarget,
                      )
                    }
                    onMouseLeave={() => setFieldsTooltipText(null)}
                    onClick={() => updateFieldRow(index, { isSecret: !field().isSecret })}
                    class={`rounded border px-1.5 py-1 text-[10px] ${
                      field().isSecret
                        ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                        : 'border-slate-700 text-slate-400'
                    }`}
                  >
                    {field().isSecret ? '••' : 'Aa'}
                  </button>
                  <button
                    type="button"
                    onMouseEnter={(e) => showFieldsTooltip('Remove field', e.currentTarget)}
                    onMouseLeave={() => setFieldsTooltipText(null)}
                    onClick={() => removeFieldRow(index)}
                    class="rounded border border-rose-500/30 px-1.5 py-1 text-[10px] text-rose-300 hover:bg-rose-500/15"
                  >
                    ×
                  </button>
                </div>
              )}
            </Index>
          </div>

          <div class="space-y-2 rounded-md border border-slate-800 bg-slate-900/50 p-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-medium text-cyan-300/90">2. Click Button / Target (after fill)</span>
              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => void startPickTarget()}
                  class="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 hover:bg-emerald-500/20"
                >
                  🎯 Pick
                </button>
                <button
                  type="button"
                  disabled={ocrBusy()}
                  onClick={() => void startOcrTarget()}
                  class="rounded border border-pink-500/40 bg-pink-500/10 px-2 py-0.5 text-[10px] font-medium text-pink-300 hover:bg-pink-500/20 disabled:opacity-50"
                >
                  {ocrBusy() ? 'OCR...' : '📷 OCR'}
                </button>
              </div>
            </div>
            <div>
              <label class="mb-1 block text-slate-400">Target Keywords (comma-separated)</label>
              <input
                type="text"
                value={textPatternsInput()}
                onInput={(e) => setTextPatternsInput(e.currentTarget.value)}
                placeholder="Log In, login, sign in, @vng.com.vn"
                class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label class="mb-1 block text-slate-400">Custom CSS Selector (optional)</label>
              <input
                type="text"
                value={customSelectorInput()}
                onInput={(e) => setCustomSelectorInput(e.currentTarget.value)}
                placeholder="button.sso-btn"
                class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-100 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <label class="flex cursor-pointer items-center gap-2 rounded-md border border-slate-800 bg-slate-900/50 px-2.5 py-2 text-slate-300">
            <input
              type="checkbox"
              checked={onlyWhenChainedInput()}
              onChange={(e) => setOnlyWhenChainedInput(e.currentTarget.checked)}
              class="accent-cyan-400"
            />
            <span class="text-[11px]">Only run when redirected from another rule (Chained SSO)</span>
          </label>

          <label class="flex cursor-pointer items-center gap-2 rounded-md border border-slate-800 bg-slate-900/50 px-2.5 py-2 text-slate-300">
            <input
              type="checkbox"
              checked={skipIfPasswordInput()}
              onChange={(e) => setSkipIfPasswordInput(e.currentTarget.checked)}
              class="accent-cyan-400"
            />
            <span class="text-[11px]">Skip if password or error input is visible</span>
          </label>

          <div class="rounded-md border border-slate-800 bg-slate-900/50 p-2.5 space-y-2">
            <div class="text-[11px] font-medium text-cyan-300/90">Post-Login Redirect (optional)</div>
            <div>
              <label class="mb-1 block text-slate-400">When Landed On URL Pattern</label>
              <input
                type="text"
                value={postLoginLandedInput()}
                onInput={(e) => setPostLoginLandedInput(e.currentTarget.value)}
                placeholder="*://qc-support.zalopay.vn/ce/master/v4*"
                class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-100 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label class="mb-1 block text-slate-400">Redirect To URL</label>
              <input
                type="text"
                value={postLoginRedirectInput()}
                onInput={(e) => setPostLoginRedirectInput(e.currentTarget.value)}
                placeholder="https://qc-support.zalopay.vn/ce/master/v3/..."
                class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              class="rounded-md border border-slate-700 px-3 py-1.5 text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void saveRule()}
              class="rounded-md bg-cyan-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Save &amp; Grant Permission
            </button>
          </div>
        </div>
      </Show>

      {/* Main List & Settings View */}
      <Show when={editingId() === null}>
        <div class="flex border-b border-slate-800 px-4 pt-2 text-xs">
          <button
            type="button"
            onClick={() => setSubTab('rules')}
            class={`border-b-2 px-3 pb-2 font-medium transition ${
              subTab() === 'rules'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Rules ({config().rules.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('settings')}
            class={`border-b-2 px-3 pb-2 font-medium transition ${
              subTab() === 'settings'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Account &amp; Logs
          </button>
        </div>

        <Show when={subTab() === 'rules'}>
          <input
            ref={importFileRef}
            type="file"
            accept=".json,application/json"
            onChange={(e) => void handleImportFile(e)}
            class="hidden"
          />
          <div class="relative flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
            <div class="flex items-center gap-1.5">
              <div class="relative">
                <button
                  type="button"
                  onClick={() => setIoMenu(ioMenu() === 'import' ? null : 'import')}
                  class="rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
                >
                  Import ▾
                </button>
                <Show when={ioMenu() === 'import'}>
                  <div class="absolute left-0 top-full z-20 mt-1 w-36 rounded-md border border-slate-700 bg-[#0d1524] p-1 shadow-xl">
                    <button
                      type="button"
                      onClick={() => void importFromClipboard()}
                      class="block w-full rounded px-2.5 py-1.5 text-left text-[11px] text-slate-200 hover:bg-slate-800 hover:text-cyan-300"
                    >
                      From Clipboard
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIoMenu(null);
                        importFileRef?.click();
                      }}
                      class="block w-full rounded px-2.5 py-1.5 text-left text-[11px] text-slate-200 hover:bg-slate-800 hover:text-cyan-300"
                    >
                      From File (.json)
                    </button>
                  </div>
                </Show>
              </div>

              <div class="relative">
                <button
                  type="button"
                  onClick={() => setIoMenu(ioMenu() === 'export' ? null : 'export')}
                  class="rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white"
                >
                  Export ▾
                </button>
                <Show when={ioMenu() === 'export'}>
                  <div class="absolute left-0 top-full z-20 mt-1 w-36 rounded-md border border-slate-700 bg-[#0d1524] p-1 shadow-xl">
                    <button
                      type="button"
                      onClick={() => void exportAllRulesToClipboard()}
                      class="block w-full rounded px-2.5 py-1.5 text-left text-[11px] text-slate-200 hover:bg-slate-800 hover:text-cyan-300"
                    >
                      Copy JSON
                    </button>
                    <button
                      type="button"
                      onClick={exportAllRulesToFile}
                      class="block w-full rounded px-2.5 py-1.5 text-left text-[11px] text-slate-200 hover:bg-slate-800 hover:text-cyan-300"
                    >
                      Download (.json)
                    </button>
                  </div>
                </Show>
              </div>
            </div>
            <div class="flex shrink-0 gap-1.5">
              <button
                type="button"
                onClick={() => void addCurrentTab()}
                class="rounded-md border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300 hover:bg-cyan-500/20"
              >
                + Current Tab
              </button>
              <button
                type="button"
                onClick={() => openEditor()}
                class="rounded-md bg-cyan-500 px-2.5 py-1 text-[11px] font-semibold text-slate-950 hover:bg-cyan-400"
              >
                + New
              </button>
            </div>
          </div>

          <div class="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
            <Show
              when={config().rules.length > 0}
              fallback={<EmptyState message="No Auto Login rules yet. Click + Current Tab to add a tool." />}
            >
              <For each={sortedRules()}>
                {(rule) => (
                  <div class="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <div class="min-w-0 flex-1">
                        <div class="flex items-center gap-2">
                          <span class="truncate text-xs font-semibold text-slate-100">{rule.name}</span>
                          <Show when={rule.onlyWhenChained}>
                            <span class="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300">
                              Chained
                            </span>
                          </Show>
                          <span class="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                            {rule.customSelector ? 'CSS' : `${rule.textPatterns.length} keywords`}
                          </span>
                          <Show when={(rule.fields?.length ?? 0) > 0}>
                            <span class="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-cyan-300">
                              {rule.fields?.length} fields
                            </span>
                          </Show>
                        </div>
                        <div class="mt-0.5 truncate font-mono text-[10px] text-cyan-300/80">{rule.urlPattern}</div>
                      </div>

                      <div class="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void toggleRule(rule.id)}
                          class={`rounded px-2 py-0.5 text-[10px] font-medium ${
                            rule.enabled
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {rule.enabled ? 'On' : 'Off'}
                        </button>
                        <button
                          type="button"
                          title="Copy rule JSON to clipboard"
                          onClick={() => void exportSingleRule(rule)}
                          class="rounded border border-slate-700 p-1 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300"
                        >
                          <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditor(rule)}
                          class="rounded border border-slate-700 px-2 py-0.5 text-[10px] text-slate-300 hover:border-cyan-400/50"
                        >
                          Edit
                        </button>
                        <ConfirmButton
                          label="Del"
                          confirmLabel="Sure?"
                          onConfirm={() => void deleteRule(rule.id)}
                          class="rounded border border-rose-500/30 px-2 py-0.5 text-[10px] text-rose-300 hover:bg-rose-500/15"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </Show>
          </div>
        </Show>

        <Show when={subTab() === 'settings'}>
          <div class="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
            <div>
              <label class="mb-1 block text-slate-400">Preferred Microsoft Account Domains</label>
              <input
                type="text"
                value={domainsInput()}
                onInput={(e) => setDomainsInput(e.currentTarget.value)}
                placeholder="@vng.com.vn, @vng"
                class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 outline-none focus:border-cyan-400"
              />
            </div>

            <div ref={settingsRowRef} class="relative flex items-end gap-2">
              <Tooltip visible={tooltipText() !== null} position={tooltipPos()}>
                <span>{tooltipText()}</span>
              </Tooltip>
              <div class="flex-1">
                <label class="mb-1 flex items-center gap-1 text-slate-400">
                  <span>Cooldown (sec)</span>
                  <span
                    onMouseEnter={(e) =>
                      showHelpTooltip('Anti-loop delay before re-clicking Login on the same tab', e.currentTarget)
                    }
                    onMouseLeave={() => setTooltipText(null)}
                    class="inline-flex h-3.5 w-3.5 cursor-help items-center justify-center rounded-full border border-slate-600 text-[9px] font-bold text-slate-400 hover:border-cyan-400 hover:text-cyan-300"
                  >
                    ?
                  </span>
                </label>
                <input
                  type="number"
                  min="3"
                  max="120"
                  value={cooldownSecInput()}
                  onInput={(e) => setCooldownSecInput(e.currentTarget.value)}
                  class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 outline-none focus:border-cyan-400"
                />
              </div>
              <div class="flex-1">
                <label class="mb-1 flex items-center gap-1 text-slate-400">
                  <span>Max Wait Loop (sec)</span>
                  <span
                    onMouseEnter={(e) =>
                      showHelpTooltip('Max time polling every 500ms for Login/Microsoft buttons', e.currentTarget)
                    }
                    onMouseLeave={() => setTooltipText(null)}
                    class="inline-flex h-3.5 w-3.5 cursor-help items-center justify-center rounded-full border border-slate-600 text-[9px] font-bold text-slate-400 hover:border-cyan-400 hover:text-cyan-300"
                  >
                    ?
                  </span>
                </label>
                <input
                  type="number"
                  min="2"
                  max="60"
                  value={maxWaitSecInput()}
                  onInput={(e) => setMaxWaitSecInput(e.currentTarget.value)}
                  class="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 outline-none focus:border-cyan-400"
                />
              </div>
              <button
                type="button"
                onClick={() => void saveGlobalSettings()}
                class="rounded-md bg-cyan-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Save
              </button>
            </div>

            <div class="pt-2">
              <div class="mb-1.5 flex items-center justify-between">
                <span class="font-medium text-slate-300">Recent Activity</span>
                <Show when={logs().length > 0}>
                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void copyLogs()}
                      class="text-[11px] text-cyan-300 hover:text-cyan-200"
                    >
                      Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => void clearLogs()}
                      class="text-[11px] text-slate-400 hover:text-rose-300"
                    >
                      Clear
                    </button>
                  </div>
                </Show>
              </div>
              <Show
                when={logs().length > 0}
                fallback={<div class="rounded border border-slate-800 p-3 text-center text-[11px] text-slate-500">No activity yet</div>}
              >
                <div class="space-y-1.5">
                  <For each={logs()}>
                    {(log) => (
                      <div class="rounded border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-[11px]">
                        <div class="flex items-center justify-between gap-2">
                          <span class="font-medium text-slate-200">{log.ruleName}</span>
                          <div class="flex items-center gap-1.5">
                            <span class="text-[10px] text-slate-500">
                              {new Date(log.timestamp).toLocaleTimeString()}
                            </span>
                            <button
                              type="button"
                              title="Copy log"
                              onClick={() => void copyText(formatLogLine(log), 'Log copied')}
                              class="rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-cyan-300"
                            >
                              <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div class="break-words [overflow-wrap:anywhere] text-slate-400">
                          <span class={getLogStepClass(log.step)}>[{log.step}]</span> {log.detail}
                        </div>
                      </div>
                    )}
                  </For>
                </div>
              </Show>
            </div>
          </div>
        </Show>
      </Show>
    </div>
  );
}

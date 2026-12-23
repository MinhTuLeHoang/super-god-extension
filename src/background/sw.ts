import type { SwRequest, SwResponse } from '@/platform/messaging';
import { sortAllTabs } from './actions/sortTabs';
import { toggleAutoClickFloatMenu } from './actions/autoClick';
import { toggleSearchScreenFloatMenu } from './actions/searchScreen';
import { attachDebugger, detachDebugger, dispatchCdpClick } from './actions/cdpClick';
import { startScreenRegionCapture } from './actions/ocrCapture';
import { initAutoLoginListeners, runAutoLoginForTab } from './actions/autoLogin';
import { appendDebugLog } from '@/platform/debugLog';

type LaunchMode = 'popup' | 'centered-window' | 'side-panel';
type ActionHandler = (payload?: unknown) => Promise<SwResponse>;

const SETTINGS_CONFIG_KEY = 'feat:settings:config';
const POPUP_WIDTH = 500;
const POPUP_HEIGHT = 460;

async function runActiveTabScript(func: () => void, label: string, successMessage: string): Promise<SwResponse> {
  const win = await chrome.windows.getLastFocused({
    windowTypes: ['normal'],
    populate: true,
  });
  const activeTab = win?.tabs?.find((t) => t.active);
  if (!activeTab?.id) {
    return { ok: false, message: 'No active browser tab found' };
  }
  if (!activeTab.url || /^(chrome|edge|about|chrome-extension):/i.test(activeTab.url)) {
    return { ok: false, message: `${label} cannot run on browser internal pages` };
  }
  await chrome.scripting.executeScript({
    target: { tabId: activeTab.id },
    func,
  });
  return { ok: true, message: successMessage };
}

const ACTION_HANDLERS: Record<string, ActionHandler> = {
  'sort-tabs': async () => {
    const { sortedCount, windowCount } = await sortAllTabs();
    return {
      ok: true,
      message: `Sorted ${sortedCount} tab(s) across ${windowCount} window(s)`,
    };
  },
  'auto-click': () => runActiveTabScript(toggleAutoClickFloatMenu, 'Auto Click', 'Auto Click menu toggled'),
  'search-screen': () =>
    runActiveTabScript(toggleSearchScreenFloatMenu, 'Search Screen', 'Search Screen menu toggled'),
  'ocr-capture-start': () =>
    runActiveTabScript(startScreenRegionCapture, 'Screen scan', 'Select a region on screen'),
  'auto-login-test': async () => {
    const win = await chrome.windows.getLastFocused({
      windowTypes: ['normal'],
      populate: true,
    });
    const activeTab = win?.tabs?.find((t) => t.active);
    if (!activeTab?.id || !activeTab.url || !/^https?:\/\//i.test(activeTab.url)) {
      return { ok: false, message: 'Active tab is not an HTTP/HTTPS page' };
    }
    return await runAutoLoginForTab(activeTab.id, activeTab.url, true);
  },
  'auto-login-pick-start': async () => {
    const win = await chrome.windows.getLastFocused({
      windowTypes: ['normal'],
      populate: true,
    });
    const activeTab = win?.tabs?.find((t) => t.active);
    if (!activeTab?.id || !activeTab.url || !/^https?:\/\//i.test(activeTab.url)) {
      return { ok: false, message: 'Active tab is not an HTTP/HTTPS page' };
    }
    try {
      await chrome.tabs.sendMessage(activeTab.id, { type: 'AUTO_LOGIN_START_PICKER' }, { frameId: 0 });
    } catch {
      await chrome.scripting.executeScript({
        target: { tabId: activeTab.id, frameIds: [0] },
        files: ['autoLoginContent.js'],
      });
      await chrome.tabs.sendMessage(activeTab.id, { type: 'AUTO_LOGIN_START_PICKER' }, { frameId: 0 });
    }
    return { ok: true, message: 'Click target button on screen (Esc to cancel)' };
  },
};

async function openCenteredWindow(): Promise<void> {
  const win = await chrome.windows.getCurrent();
  const width = POPUP_WIDTH + 16;
  const height = POPUP_HEIGHT + 36;
  const left = Math.round((win.left ?? 0) + ((win.width ?? 1200) - width) / 2);
  const top = Math.round((win.top ?? 0) + ((win.height ?? 800) - height) / 2);

  await chrome.windows.create({
    url: chrome.runtime.getURL('shell/popup.html'),
    type: 'popup',
    width,
    height,
    left,
    top,
    focused: true,
  });
}

async function getLaunchMode(): Promise<LaunchMode> {
  try {
    const res = await chrome.storage.local.get(SETTINGS_CONFIG_KEY);
    const cfg = res[SETTINGS_CONFIG_KEY] as { launchMode?: LaunchMode } | undefined;
    if (cfg?.launchMode === 'centered-window' || cfg?.launchMode === 'side-panel') {
      return cfg.launchMode;
    }
    return 'popup';
  } catch {
    return 'popup';
  }
}

async function syncLaunchBehavior(mode?: LaunchMode): Promise<void> {
  try {
    const resolved = mode ?? (await getLaunchMode());
    await chrome.action.setPopup({
      popup: resolved === 'popup' ? 'shell/popup.html' : '',
    });
    await chrome.sidePanel.setPanelBehavior({
      openPanelOnActionClick: resolved === 'side-panel',
    });
  } catch {
    // Non-fatal
  }
}

chrome.runtime.onInstalled.addListener((details) => {
  void appendDebugLog(['sw', 'lifecycle'], `onInstalled: ${details.reason}`);
  void syncLaunchBehavior();
});

chrome.runtime.onStartup.addListener(() => {
  void appendDebugLog(['sw', 'lifecycle'], 'onStartup');
  void syncLaunchBehavior();
});

initAutoLoginListeners();

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== 'local') return;
  const cfgChange = changes[SETTINGS_CONFIG_KEY];
  if (cfgChange) {
    const prevMode = (cfgChange.oldValue as { launchMode?: LaunchMode } | undefined)?.launchMode;
    const nextMode = (cfgChange.newValue as { launchMode?: LaunchMode } | undefined)?.launchMode;
    if (prevMode !== nextMode) {
      void appendDebugLog(['sw', 'settings'], `launchMode changed: ${prevMode ?? 'popup'} -> ${nextMode ?? 'popup'}`);
      void syncLaunchBehavior(nextMode ?? 'popup');
    }
  }
});

chrome.action.onClicked.addListener(async () => {
  const launchMode = await getLaunchMode();
  if (launchMode === 'centered-window') {
    await openCenteredWindow();
  }
});

async function reopenFeatureSurface(windowId?: number): Promise<void> {
  const mode = await getLaunchMode();
  if (mode === 'side-panel') return;
  if (mode === 'popup' && typeof chrome.action.openPopup === 'function') {
    try {
      await chrome.action.openPopup({ windowId });
      return;
    } catch {
      // Fallback to centered window if openPopup is blocked without user gesture
    }
  }
  await openCenteredWindow();
}

type AutoClickCdpMessage =
  | { type: 'AUTO_CLICK_CDP_ATTACH' }
  | { type: 'AUTO_CLICK_CDP_DETACH' }
  | { type: 'AUTO_CLICK_CDP_CLICK'; x: number; y: number };

chrome.runtime.onMessage.addListener(
  (
    message:
      | SwRequest
      | { type: 'OCR_CAPTURE_REGION'; rect: unknown }
      | { type: 'AUTO_LOGIN_PICKED'; text: string; selector: string }
      | AutoClickCdpMessage,
    sender,
    sendResponse,
  ) => {
    if (
      message?.type === 'AUTO_CLICK_CDP_ATTACH' ||
      message?.type === 'AUTO_CLICK_CDP_DETACH' ||
      message?.type === 'AUTO_CLICK_CDP_CLICK'
    ) {
      (async () => {
        const tabId = sender.tab?.id;
        if (tabId == null) {
          sendResponse({ ok: false, message: 'No sender tab' });
          return;
        }
        try {
          if (message.type === 'AUTO_CLICK_CDP_ATTACH') {
            await attachDebugger(tabId);
          } else if (message.type === 'AUTO_CLICK_CDP_DETACH') {
            await detachDebugger(tabId);
          } else {
            await dispatchCdpClick(tabId, message.x, message.y);
          }
          sendResponse({ ok: true });
        } catch (err) {
          sendResponse({
            ok: false,
            message: err instanceof Error ? err.message : 'CDP error',
          });
        }
      })();
      return true;
    }

    if (message?.type === 'AUTO_LOGIN_PICKED') {
      (async () => {
        try {
          await chrome.storage.local.set({
            'feat:auto-login:pendingPickResult': {
              text: message.text,
              selector: message.selector,
              ts: Date.now(),
            },
            'shell:pendingFeature': 'auto-login',
          });
          await reopenFeatureSurface(sender.tab?.windowId);
        } catch {
          // Non-fatal
        }
      })();
      return false;
    }

    if (message?.type === 'OCR_CAPTURE_REGION') {
    (async () => {
      try {
        const windowId = sender.tab?.windowId;
        const dataUrl = await chrome.tabs.captureVisibleTab(windowId as number, { format: 'png' });
        const modeRes = await chrome.storage.local.get('feat:auto-login:pendingCaptureMode');
        const isAutoLoginOcr = modeRes['feat:auto-login:pendingCaptureMode'] === 'ocr';

        if (isAutoLoginOcr) {
          await chrome.storage.local.remove('feat:auto-login:pendingCaptureMode');
          await chrome.storage.local.set({
            'feat:auto-login:pendingOcrCapture': { dataUrl, rect: message.rect, ts: Date.now() },
            'shell:pendingFeature': 'auto-login',
          });
          await reopenFeatureSurface(windowId);
          return;
        }

        await chrome.storage.local.set({
          'shell:pendingOcrCapture': { dataUrl, rect: message.rect },
          'shell:pendingFeature': 'ocr',
        });
        await reopenFeatureSurface(windowId);
      } catch {
        // Non-fatal
      }
    })();
    return false;
  }

  if (message?.type !== 'EXECUTE_ACTION') return false;

  (async () => {
    try {
      const handler = ACTION_HANDLERS[message.actionId];
      if (!handler) {
        sendResponse({ ok: false, message: `Unknown action: ${message.actionId}` });
        return;
      }
      const result = await handler(message.payload);
      sendResponse(result);
    } catch (err) {
      sendResponse({
        ok: false,
        message: err instanceof Error ? err.message : 'Service worker error',
      });
    }
  })();

  return true;
});

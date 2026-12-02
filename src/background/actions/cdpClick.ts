const attachedTabs = new Set<number>();

chrome.debugger.onDetach.addListener((source) => {
  if (source.tabId != null) {
    attachedTabs.delete(source.tabId);
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  attachedTabs.delete(tabId);
});

/**
 * Ensures the Chrome DevTools Protocol debugger is attached to the given tab.
 */
export async function attachDebugger(tabId: number): Promise<void> {
  if (attachedTabs.has(tabId)) return;
  await chrome.debugger.attach({ tabId }, '1.3');
  attachedTabs.add(tabId);
}

/**
 * Detaches the Chrome DevTools Protocol debugger from the given tab if attached.
 */
export async function detachDebugger(tabId: number): Promise<void> {
  if (!attachedTabs.has(tabId)) return;
  attachedTabs.delete(tabId);
  try {
    await chrome.debugger.detach({ tabId });
  } catch {
    // Already detached externally
  }
}

/**
 * Dispatches a trusted OS-level mouse click via CDP Input.dispatchMouseEvent.
 */
export async function dispatchCdpClick(tabId: number, x: number, y: number): Promise<void> {
  await attachDebugger(tabId);
  const target: chrome.debugger.Debuggee = { tabId };
  await chrome.debugger.sendCommand(target, 'Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x,
    y,
    button: 'none',
    buttons: 0,
  });
  await chrome.debugger.sendCommand(target, 'Input.dispatchMouseEvent', {
    type: 'mousePressed',
    x,
    y,
    button: 'left',
    buttons: 1,
    clickCount: 1,
  });
  await chrome.debugger.sendCommand(target, 'Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    x,
    y,
    button: 'left',
    buttons: 0,
    clickCount: 1,
  });
}

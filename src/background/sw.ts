import type { SwRequest, SwResponse } from '@/platform/messaging';
import { sortAllTabs } from './actions/sortTabs';

type ActionHandler = (payload?: unknown) => Promise<SwResponse>;

const ACTION_HANDLERS: Record<string, ActionHandler> = {
  'sort-tabs': async () => {
    const { sortedCount, windowCount } = await sortAllTabs();
    return {
      ok: true,
      message: `Sorted ${sortedCount} tab(s) across ${windowCount} window(s)`,
    };
  },
};

chrome.runtime.onMessage.addListener((message: SwRequest, _sender, sendResponse) => {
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

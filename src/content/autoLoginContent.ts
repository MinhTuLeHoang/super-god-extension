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
  | { type: 'AUTO_LOGIN_DOM_CLICK'; x: number; y: number };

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

    return false;
  });
}

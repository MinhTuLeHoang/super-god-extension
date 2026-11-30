#!/bin/bash
set -euo pipefail

EXT_ID="${1:-nafoojofgbbiikchcomoahijpemdkhoh}"
EXT_NAME="${2:-Super God}"

if [[ "$OSTYPE" != "darwin"* ]]; then
  echo "reload-extension.sh currently supports macOS browsers only."
  exit 1
fi

BROWSER_APP=""
if pgrep -x "Microsoft Edge" >/dev/null 2>&1 || [ -d "/Applications/Microsoft Edge.app" ]; then
  BROWSER_APP="Microsoft Edge"
elif pgrep -x "Google Chrome" >/dev/null 2>&1 || [ -d "/Applications/Google Chrome.app" ]; then
  BROWSER_APP="Google Chrome"
else
  echo "Neither Microsoft Edge nor Google Chrome was found."
  exit 1
fi

EXT_SCHEME="chrome"
if [ "$BROWSER_APP" = "Microsoft Edge" ]; then
  EXT_SCHEME="edge"
fi

RESULT=$(osascript - "$BROWSER_APP" "$EXT_ID" "$EXT_SCHEME" "$EXT_NAME" <<'EOF'
on run argv
  set browserName to item 1 of argv
  set extId to item 2 of argv
  set extScheme to item 3 of argv
  set extName to item 4 of argv

  using terms from application "Microsoft Edge"
    tell application browserName
      set extTab to missing value
      set tempWin to missing value

      repeat with w in windows
        set tabList to tabs of w
        repeat with t in tabList
          set tabUrl to URL of t
          if (tabUrl starts with "chrome://extensions") or (tabUrl starts with "edge://extensions") then
            set extTab to t
            exit repeat
          end if
        end repeat
        if extTab is not missing value then exit repeat
      end repeat

      if extTab is missing value then
        set tempWin to make new window with properties {bounds:{0, 0, 1, 1}}
        set minimized of tempWin to true
        set extTab to active tab of tempWin
        set URL of extTab to (extScheme & "://extensions/?id=" & extId)
        delay 0.8
      end if

      set jsCode to "(() => { const mgr = document.querySelector('extensions-manager'); if (mgr && mgr.shadowRoot) { const list = mgr.shadowRoot.querySelector('extensions-item-list'); const item = list && list.shadowRoot ? list.shadowRoot.querySelector('extensions-item#" & extId & "') : null; if (item && item.shadowRoot) { const btn = item.shadowRoot.querySelector('#dev-reload-button, #reload-button'); if (btn) { btn.click(); return 'RELOADED_CHROME_LIST'; } } const detail = mgr.shadowRoot.querySelector('extensions-detail-view'); if (detail && detail.shadowRoot) { const btn = detail.shadowRoot.querySelector('#dev-reload-button, #reload-button'); if (btn) { btn.click(); return 'RELOADED_CHROME_DETAIL'; } } } function findTitle(root) { for (const el of root.querySelectorAll('*')) { if (el.children.length === 0 && el.textContent && el.textContent.trim() === '" & extName & "') return el; if (el.shadowRoot) { const r = findTitle(el.shadowRoot); if (r) return r; } } return null; } function findReloadBtn(root) { for (const el of root.querySelectorAll('*')) { const isBtn = /BUTTON|FLUENT-BUTTON/.test(el.tagName) || el.getAttribute('role') === 'button'; if (isBtn && ((el.textContent && el.textContent.trim() === 'Reload') || /reload/i.test(el.getAttribute('aria-label') || ''))) return el; if (el.shadowRoot) { const r = findReloadBtn(el.shadowRoot); if (r) return r; } } return null; } const titleEl = findTitle(document); if (titleEl) { let cur = titleEl; for (let i = 0; i < 12; i++) { cur = cur.parentElement || cur.getRootNode()?.host; if (!cur) break; const btn = findReloadBtn(cur.shadowRoot || cur); if (btn) { btn.click(); return 'RELOADED_EDGE_CARD'; } } } return 'BUTTON_NOT_FOUND'; })();"

      set res to "BUTTON_NOT_FOUND"
      repeat with attempt from 1 to 5
        set res to execute extTab javascript jsCode
        if res starts with "RELOADED" then exit repeat
        delay 0.4
      end repeat

      if tempWin is not missing value then
        close tempWin
      end if

      return res
    end tell
  end using terms from
end run
EOF
)

echo "$BROWSER_APP extension ($EXT_NAME / $EXT_ID): $RESULT"
if [[ "$RESULT" != RELOADED* ]]; then
  exit 1
fi

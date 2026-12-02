# AGENTS.md — Super God Extension Workflow

## 1. Git Branch Rule
- Never edit or commit directly on `master`.
- Always create a working branch before modifying code using the naming pattern: `<prefix>/<summary-keywords>` (lowercase, hyphen-separated), e.g.:
  - `feature/new-tool`
  - `hotfix/auto-click-canvas`
  - `refactor/cleanup-sw`

## 2. Node Environment
- This project requires `node >= 22` (see `package.json`).
- If the default `node` in PATH is older (e.g. Node 14), prepend the latest nvm Node version before running scripts:
  ```bash
  export PATH="$HOME/.nvm/versions/node/$(ls $HOME/.nvm/versions/node 2>/dev/null | sort -V | tail -n1)/bin:$PATH"
  ```

## 3. Build, Budget & Lint (Required after every code change)
Run typecheck, Vite production build (`build/`), bundle budget check, and ESLint:
```bash
./node_modules/.bin/tsc -b && ./node_modules/.bin/vite build --emptyOutDir && node scripts/check-budget.mjs && ./node_modules/.bin/eslint .
```

## 4. Reload Extension (Required after every successful build)
Always reload the unpacked extension in Microsoft Edge / Google Chrome immediately after building so the user can test right away:
```bash
bash scripts/reload-extension.sh
```
- The script automatically detects `Microsoft Edge` or `Google Chrome`, opens `edge://extensions` / `chrome://extensions` in the background if needed, clicks Reload on `Super God`, and closes the temporary tab if it created one.
- Do not skip this step and ask the user to reload manually unless `scripts/reload-extension.sh` fails.

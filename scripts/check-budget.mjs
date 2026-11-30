import { readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const MAX_INITIAL_SHELL_BYTES = 40 * 1024; // 40 KB uncompressed (~15 KB gzip) for popup + shared SolidJS shell chunk
const assetsDir = resolve('build/assets');

try {
  const files = readdirSync(assetsDir);
  const initialShellFiles = files.filter(
    (name) => name === 'popup.js' || /^chunk-AppShell-.*\.js$/.test(name),
  );

  if (initialShellFiles.length === 0) {
    console.error('[BUDGET ERROR] No initial shell JS files found in build/assets.');
    process.exit(1);
  }

  let totalBytes = 0;
  for (const file of initialShellFiles) {
    totalBytes += statSync(resolve(assetsDir, file)).size;
  }

  const kb = (totalBytes / 1024).toFixed(2);
  if (totalBytes > MAX_INITIAL_SHELL_BYTES) {
    console.error(
      `[BUDGET FAILED] Initial Popup Shell (${initialShellFiles.join(', ')}) is ${kb} KB (limit: ${(MAX_INITIAL_SHELL_BYTES / 1024).toFixed(0)} KB).`,
    );
    process.exit(1);
  }

  console.log(
    `[BUDGET PASSED] Initial Popup Shell (${initialShellFiles.join(' + ')}) is ${kb} KB uncompressed.`,
  );
} catch (err) {
  console.error('[BUDGET ERROR] Could not inspect build/assets:', err);
  process.exit(1);
}

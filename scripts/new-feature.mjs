import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rawId = process.argv[2];
if (!rawId || !/^[a-z0-9-]+$/.test(rawId)) {
  console.error('Usage: npm run new-feature <kebab-case-id>');
  process.exit(1);
}

const targetDir = resolve('src/features', rawId);
if (existsSync(targetDir)) {
  console.error(`Feature "${rawId}" already exists at ${targetDir}`);
  process.exit(1);
}

const templateDir = resolve('src/features/_template');
mkdirSync(targetDir, { recursive: true });
cpSync(templateDir, targetDir, { recursive: true });

const title = rawId
  .split('-')
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join(' ');
const camel = rawId.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

const manifestPath = resolve(targetDir, 'manifest.ts');
const manifestContent = readFileSync(manifestPath, 'utf8')
  .replace('templateManifest', `${camel}Manifest`)
  .replace("'template-feature'", `'${rawId}'`)
  .replace("'Template Feature'", `'${title}'`);
writeFileSync(manifestPath, manifestContent);

console.log(`Created feature scaffold at src/features/${rawId}/`);
console.log(`Next: import ${camel}Manifest in src/registry/features.manifest.ts`);

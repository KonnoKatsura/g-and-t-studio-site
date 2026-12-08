import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const entry = resolve(root, 'studio.html');
const base = '/g-and-t-studio-site/';
const html = await readFile(entry, 'utf8');
const check = process.argv.includes('--check');
// Compile only the interactive portal; static rooms and their media stay in place.
const bundle = await build({
  root, base, configFile: false, publicDir: false,
  plugins: [react(), {
    name: 'portal-input',
    transformIndexHtml: { order: 'pre', handler: () =>
      '<html><head></head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>' }
  }],
  build: { write: false, emptyOutDir: false, rollupOptions: { input: entry } }
});
let next = html;
for (const [extension, pattern] of [
  ['.js', /<script type="module" crossorigin src="([^"]+)"><\/script>/],
  ['.css', /<link rel="stylesheet" crossorigin href="([^"]+)">/]
]) {
  const match = html.match(pattern);
  const outputs = bundle.output.filter(o => o.fileName.endsWith(extension));
  if (!match || outputs.length !== 1) throw new Error('Unexpected portal output: ' + extension);
  const oldUrl = match[1];
  if (!oldUrl.startsWith(base + 'assets/')) throw new Error('Invalid asset URL');
  const previous = await readFile(resolve(root, oldUrl.slice(base.length)));
  const out = outputs[0];
  const bytes = Buffer.from(out.type === 'chunk' ? out.code : out.source);
  // The former multi-page build prepended this placeholder for extracted CSS.
  const cssMarker = Buffer.from('/* empty css               */');
  const comparable = extension === '.js' && previous.subarray(0, cssMarker.length).equals(cssMarker)
    ? previous.subarray(cssMarker.length) : previous;
  if (bytes.equals(previous) || bytes.equals(comparable)) continue;
  if (check) throw new Error('Rebuild needed: ' + extension);
  const dest = resolve(root, out.fileName);
  const existing = await readFile(dest).catch(e => { if (e.code !== 'ENOENT') throw e; });
  if (existing && !existing.equals(bytes)) throw new Error('Existing asset differs: ' + out.fileName);
  if (!existing) await writeFile(dest, bytes, { flag: 'wx' });
  next = next.replace(oldUrl, base + out.fileName);
}
if (next !== html) await writeFile(entry, next);
console.log(next === html ? 'Portal matches its editable source.' : 'Portal updated locally.');

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = join(root, 'node_modules');
const vendor = join(root, 'public', 'vendor');

const imglyData = join(nm, '@imgly', 'background-removal-data', 'dist');
const compression = join(nm, 'browser-image-compression', 'dist', 'browser-image-compression.js');

if (!existsSync(imglyData) || !existsSync(compression)) {
  console.error('Missing dependencies. Run "npm install" first.');
  process.exit(1);
}

mkdirSync(vendor, { recursive: true });
cpSync(compression, join(vendor, 'browser-image-compression.js'));

const NEEDED = [
  '/onnxruntime-web/ort-wasm-simd.wasm',
  '/onnxruntime-web/ort-wasm-simd-threaded.wasm',
  '/models/small',
];

const all = JSON.parse(readFileSync(join(imglyData, 'resources.json'), 'utf8'));
const trimmed = {};
const outDir = join(vendor, 'imgly');
mkdirSync(outDir, { recursive: true });

for (const key of NEEDED) {
  if (!all[key]) throw new Error(`Resource ${key} not found in background-removal-data`);
  trimmed[key] = all[key];
  for (const chunk of all[key].chunks) {
    cpSync(join(imglyData, chunk.hash), join(outDir, chunk.hash));
  }
}
writeFileSync(join(outDir, 'resources.json'), JSON.stringify(trimmed));

console.log('Vendor assets ready in public/vendor');

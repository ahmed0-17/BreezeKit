export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  const mb = bytes / (1024 * 1024);
  return `${mb >= 100 ? mb.toFixed(0) : mb.toFixed(2)} MB`;
}

export function percentChange(original, next) {
  if (!original) return 0;
  return Math.round((1 - next / original) * 100);
}

export function splitName(name) {
  const i = name.lastIndexOf('.');
  if (i <= 0) return { base: name, ext: '' };
  return { base: name.slice(0, i), ext: name.slice(i + 1).toLowerCase() };
}

export const EXT_BY_MIME = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export const LABEL_BY_MIME = {
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
};

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function uniqueName(name, taken) {
  if (!taken.has(name)) {
    taken.add(name);
    return name;
  }
  const { base, ext } = splitName(name);
  let n = 2;
  let candidate;
  do {
    candidate = `${base}-${n}${ext ? `.${ext}` : ''}`;
    n += 1;
  } while (taken.has(candidate));
  taken.add(candidate);
  return candidate;
}

export async function zipResults(results, zipName) {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const taken = new Set();
  results.forEach((r) => zip.file(uniqueName(r.name, taken), r.blob));
  const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' });
  downloadBlob(blob, zipName);
}

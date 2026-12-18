import { useCallback, useEffect, useMemo, useState } from 'react';
import { EXT_BY_MIME, splitName } from '../utils/files';
import { decode, readSize, renderImage, toBlob } from './useCanvasEngine';

const MAX_SIDE = 2048;
const PUBLIC_PATH = () => `${window.location.origin}/vendor/imgly/`;
const cutouts = new WeakMap();
const listeners = new Set();
const fetches = new Map();
let libPromise = null;

const emit = (state) => listeners.forEach((fn) => fn(state));

function loadLib() {
  if (!libPromise) {
    libPromise = import('@imgly/background-removal').catch((e) => {
      libPromise = null;
      throw e;
    });
  }
  return libPromise;
}

function onProgress(key, current, total) {
  if (key.startsWith('fetch:')) {
    fetches.set(key, { current, total });
    let c = 0;
    let t = 0;
    fetches.forEach((v) => {
      c += v.current;
      t += v.total;
    });
    if (t > 0 && c < t) {
      emit({ phase: 'download', pct: Math.min(99, Math.round((c / t) * 100)) });
      return;
    }
  }
  emit({ phase: 'process', pct: null });
}

async function cutout(file) {
  if (typeof WebAssembly === 'undefined') throw new Error('This browser does not support WebAssembly. Please update your browser.');

  const natural = await readSize(file);
  let source = file;
  if (Math.max(natural.width, natural.height) > MAX_SIDE) {
    const scaled = await renderImage(file, { maxSide: MAX_SIDE, mime: 'image/png' });
    source = scaled.blob;
  }

  const lib = await loadLib();
  const removeBackground = lib.removeBackground || lib.default;
  try {
    return await removeBackground(source, {
      publicPath: PUBLIC_PATH(),
      model: 'small',
      output: { format: 'image/png', quality: 1 },
      progress: onProgress,
    });
  } finally {
    fetches.clear();
    emit(null);
  }
}

function getCutout(file) {
  let promise = cutouts.get(file);
  if (!promise) {
    promise = cutout(file).catch((e) => {
      cutouts.delete(file);
      throw new Error(
        e?.message && /WebAssembly|too large|memory/i.test(e.message)
          ? e.message
          : 'Could not remove the background. Try a smaller image or a different browser.'
      );
    });
    cutouts.set(file, promise);
  }
  return promise;
}

async function compose(file, cut, { bg, color, format }) {
  const transparent = bg === 'transparent';
  let mime = format;
  if (transparent && mime === 'image/jpeg') mime = 'image/png';

  const img = await decode(cut);
  try {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!transparent) {
      ctx.fillStyle = bg === 'white' ? '#ffffff' : bg === 'black' ? '#000000' : color;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await toBlob(canvas, mime, 0.95);
    canvas.width = canvas.height = 0;
    const { base } = splitName(file.name);
    return { blob, name: `${base}-no-bg.${EXT_BY_MIME[mime]}`, size: blob.size, width: w, height: h };
  } finally {
    if (typeof img.close === 'function') img.close();
  }
}

export function preloadBackgroundModel() {
  if (typeof window === 'undefined') return;
  loadLib()
    .then((lib) => (lib.preload ? lib.preload({ publicPath: PUBLIC_PATH(), model: 'small', progress: () => {} }) : null))
    .catch(() => {});
}

export function useBackgroundRemoval() {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    listeners.add(setProgress);
    return () => listeners.delete(setProgress);
  }, []);

  const process = useCallback(async (file, options) => {
    const cut = await getCutout(file);
    return compose(file, cut, options);
  }, []);

  return useMemo(() => ({ process, progress }), [process, progress]);
}

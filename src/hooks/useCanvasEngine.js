import { useMemo } from 'react';
import { EXT_BY_MIME, splitName } from '../utils/files';

const MAX_PIXELS = 268_000_000;

export async function decode(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file);
    } catch {
      /* fall back to <img> */
    }
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read this image'));
    };
    img.src = url;
  });
}

const sizeOf = (src) => ({
  width: src.naturalWidth || src.width,
  height: src.naturalHeight || src.height,
});

export function toBlob(canvas, mime, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) return reject(new Error('Could not export this image'));
        if (blob.type !== mime) {
          return reject(new Error(`This browser cannot export ${mime.replace('image/', '').toUpperCase()}`));
        }
        resolve(blob);
      },
      mime,
      quality
    );
  });
}

export async function renderImage(file, { width, height, maxSide, mime, quality = 0.92, background = '#ffffff' }) {
  const src = await decode(file);
  try {
    const natural = sizeOf(src);
    const limit = maxSide ? Math.min(1, maxSide / Math.max(natural.width, natural.height)) : 1;
    const w = Math.max(1, Math.round(width ?? natural.width * limit));
    const h = Math.max(1, Math.round(height ?? natural.height * limit));
    if (w * h > MAX_PIXELS) throw new Error('Image is too large for this browser');

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (mime === 'image/jpeg') {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, w, h);

    const blob = await toBlob(canvas, mime, quality);
    canvas.width = canvas.height = 0;
    return { blob, width: w, height: h, natural };
  } finally {
    if (typeof src.close === 'function') src.close();
  }
}

export async function readSize(file) {
  const src = await decode(file);
  const size = sizeOf(src);
  if (typeof src.close === 'function') src.close();
  return size;
}

export async function convertImage(file, { mime, quality, background }) {
  const { blob, width, height } = await renderImage(file, { mime, quality, background });
  const { base } = splitName(file.name);
  return { blob, name: `${base}.${EXT_BY_MIME[mime]}`, size: blob.size, width, height };
}

export function targetSize(natural, opts) {
  if (opts.mode === 'percent') {
    const s = Math.max(1, Number(opts.percent) || 100) / 100;
    return { width: natural.width * s, height: natural.height * s };
  }
  const w = Number(opts.width) || 0;
  const h = Number(opts.height) || 0;
  if (!w && !h) throw new Error('Enter a width or height');
  if (w && h) {
    if (!opts.lock) return { width: w, height: h };
    const s = Math.min(w / natural.width, h / natural.height);
    return { width: natural.width * s, height: natural.height * s };
  }
  const s = w ? w / natural.width : h / natural.height;
  return { width: natural.width * s, height: natural.height * s };
}

export async function resizeImage(file, opts) {
  const natural = await readSize(file);
  const { width, height } = targetSize(natural, opts);
  const mime =
    opts.format === 'original'
      ? EXT_BY_MIME[file.type]
        ? file.type
        : 'image/png'
      : opts.format;
  const out = await renderImage(file, { width, height, mime, quality: opts.quality, background: '#ffffff' });
  const { base } = splitName(file.name);
  return {
    blob: out.blob,
    name: `${base}-${out.width}x${out.height}.${EXT_BY_MIME[mime]}`,
    size: out.blob.size,
    width: out.width,
    height: out.height,
    fromWidth: natural.width,
    fromHeight: natural.height,
  };
}

export function useCanvasEngine() {
  return useMemo(() => ({ convert: convertImage, resize: resizeImage, readSize }), []);
}

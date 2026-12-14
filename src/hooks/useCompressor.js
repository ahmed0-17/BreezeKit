import { useCallback } from 'react';
import imageCompression from 'browser-image-compression';
import { EXT_BY_MIME, splitName } from '../utils/files';

export function useCompressor() {
  return useCallback(async (file, opts) => {
    const sourceMime = EXT_BY_MIME[file.type] ? file.type : 'image/jpeg';
    const mime = opts.format === 'original' ? sourceMime : opts.format;

    const blob = await imageCompression(file, {
      maxSizeMB: Number.POSITIVE_INFINITY,
      maxWidthOrHeight: opts.maxDimension || undefined,
      initialQuality: opts.quality,
      fileType: mime,
      useWebWorker: true,
      libURL: new URL('/vendor/browser-image-compression.js', window.location.origin).href,
      alwaysKeepResolution: true,
      maxIteration: 2,
    });

    const { base } = splitName(file.name);
    const sameFormat = mime === file.type;

    if (sameFormat && blob.size >= file.size && !opts.maxDimension) {
      return {
        blob: file,
        name: file.name,
        size: file.size,
        note:
          mime === 'image/png'
            ? 'PNG is lossless — choose WebP or JPEG for a smaller file'
            : 'Already optimized — original kept',
      };
    }

    return {
      blob,
      name: `${base}-compressed.${EXT_BY_MIME[mime]}`,
      size: blob.size,
    };
  }, []);
}

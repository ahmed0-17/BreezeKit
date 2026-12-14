import { useCallback, useEffect, useRef, useState } from 'react';
import { CircleAlert, CloudUpload } from 'lucide-react';

export const ACCEPT_BASIC = ['image/jpeg', 'image/png', 'image/webp'];
export const ACCEPT_ALL = [...ACCEPT_BASIC, 'image/gif', 'image/bmp', 'image/avif'];

const MIME_BY_EXT = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  avif: 'image/avif',
};

const LABELS = {
  'image/jpeg': 'JPG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/gif': 'GIF',
  'image/bmp': 'BMP',
  'image/avif': 'AVIF',
};

function isAccepted(file, accept) {
  if (file.type) return accept.includes(file.type);
  const ext = file.name.split('.').pop()?.toLowerCase();
  return accept.includes(MIME_BY_EXT[ext]);
}

export default function DropZone({
  onFiles,
  accept = ACCEPT_BASIC,
  multiple = true,
  maxSizeMB = 50,
  compact = false,
  noun = 'image',
}) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);
  const [errors, setErrors] = useState([]);

  const handle = useCallback(
    (fileList) => {
      const files = Array.from(fileList || []);
      if (!files.length) return;
      const valid = [];
      const rejected = [];
      for (const f of files) {
        if (!isAccepted(f, accept)) rejected.push(`${f.name} — unsupported format`);
        else if (f.size === 0) rejected.push(`${f.name} — file is empty`);
        else if (f.size > maxSizeMB * 1024 * 1024) rejected.push(`${f.name} — larger than ${maxSizeMB} MB`);
        else valid.push(f);
      }
      setErrors(rejected);
      const final = multiple ? valid : valid.slice(0, 1);
      if (final.length) onFiles(final);
    },
    [accept, multiple, maxSizeMB, onFiles]
  );

  useEffect(() => {
    const onPaste = (e) => {
      const files = Array.from(e.clipboardData?.files || []);
      if (files.length) {
        e.preventDefault();
        handle(files);
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [handle]);

  const formats = accept.map((m) => LABELS[m]).join(', ');

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label={`Upload ${noun}${multiple ? 's' : ''}`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          handle(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition-all ${
          compact ? 'gap-2 px-6 py-8' : 'gap-4 px-6 py-14 sm:py-20'
        } ${
          over
            ? 'scale-[1.01] border-brand bg-brand-soft'
            : 'border-line bg-surface hover:border-brand/60 hover:bg-brand-soft/40'
        }`}
      >
        <span
          className={`flex items-center justify-center rounded-2xl bg-brand-soft text-brand transition-transform ${
            compact ? 'h-12 w-12' : 'h-16 w-16'
          } ${over ? 'scale-110' : ''}`}
        >
          <CloudUpload size={compact ? 24 : 32} />
        </span>
        <div>
          <p className={`font-display font-bold text-ink ${compact ? 'text-base' : 'text-xl'}`}>
            {over
              ? `Drop to add ${noun}${multiple ? 's' : ''}`
              : multiple
                ? `Drop ${noun}s here or click to browse`
                : `Drop a ${noun} here or click to browse`}
          </p>
          <p className="mt-1.5 text-sm text-ink-3">
            {formats} · up to {maxSizeMB} MB{multiple ? ' each' : ''}
            {noun === 'image' && (
              <>
                {' '}
                · Press <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-xs">Ctrl</kbd>
                {' + '}
                <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-xs">V</kbd> to paste
              </>
            )}
          </p>
        </div>
        {!compact && (
          <span className="mt-1 inline-flex h-12 items-center rounded-xl bg-gradient-to-b from-blue-500 to-brand px-7 text-sm font-semibold text-white shadow-md shadow-blue-600/25 ring-1 ring-inset ring-white/15">
            Select {noun}
            {multiple ? 's' : ''}
          </span>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept.join(',')}
          multiple={multiple}
          tabIndex={-1}
          className="sr-only"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            handle(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="mt-3 space-y-1.5 rounded-xl bg-err-soft p-3 text-sm text-err-ink">
          {errors.map((m) => (
            <li key={m} className="flex items-start gap-2">
              <CircleAlert size={16} className="mt-0.5 shrink-0" />
              <span className="break-all">{m}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

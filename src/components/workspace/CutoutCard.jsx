import { useEffect, useState } from 'react';
import { CircleAlert, Download, LoaderCircle, X } from 'lucide-react';
import { downloadBlob, formatBytes } from '../../utils/files';

const CHECKER = {
  backgroundImage:
    'linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)',
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0',
  backgroundColor: '#f1f5f9',
};

function useObjectUrl(blob) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (!blob) {
      setUrl('');
      return undefined;
    }
    const next = URL.createObjectURL(blob);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [blob]);
  return url;
}

export default function CutoutCard({ item, onRemove }) {
  const { file, previewUrl, status, result, error } = item;
  const done = status === 'done' && result;
  const resultUrl = useObjectUrl(done ? result.blob : null);

  return (
    <li className="card overflow-hidden">
      <div className="grid grid-cols-2 gap-px bg-line">
        <figure className="relative bg-surface">
          <img src={previewUrl} alt="Original" className="aspect-[4/3] w-full object-contain" />
          <figcaption className="absolute left-2 top-2 rounded-md bg-ink/70 px-2 py-0.5 text-xs font-semibold text-white">Original</figcaption>
        </figure>
        <figure className="relative" style={CHECKER}>
          {done && resultUrl ? (
            <img src={resultUrl} alt="Background removed" className="aspect-[4/3] w-full object-contain" />
          ) : (
            <div className="flex aspect-[4/3] w-full items-center justify-center">
              {status === 'error' ? (
                <CircleAlert size={28} className="text-err-ink" aria-label="Failed" />
              ) : (
                <LoaderCircle size={28} className="animate-spin text-brand" aria-label="Processing" />
              )}
            </div>
          )}
          <figcaption className="absolute left-2 top-2 rounded-md bg-brand px-2 py-0.5 text-xs font-semibold text-white">Result</figcaption>
        </figure>
      </div>

      <div className="flex items-center gap-3 p-3 sm:p-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink" title={file.name}>
            {file.name}
          </p>
          <p className="tabular mt-0.5 text-xs text-ink-3">
            {status === 'processing' && 'Removing background…'}
            {done && `${result.width}×${result.height} px · ${formatBytes(result.size)}`}
            {status === 'error' && <span className="text-err-ink">{error}</span>}
          </p>
        </div>
        {done && (
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, result.name)}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-b from-blue-500 to-brand px-4 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all hover:from-blue-500 hover:to-brand-hover active:scale-[0.97]"
          >
            <Download size={16} /> Download
          </button>
        )}
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${file.name}`}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <X size={18} />
        </button>
      </div>
    </li>
  );
}


import { CircleAlert, Download, LoaderCircle, X } from 'lucide-react';
import { downloadBlob, formatBytes, percentChange } from '../../utils/files';

function Pill({ change }) {
  const style =
    change > 0 ? 'bg-ok-soft text-ok-ink' : change < 0 ? 'bg-surface-2 text-ink-2' : 'bg-surface-2 text-ink-3';
  const text = change > 0 ? `−${change}%` : change < 0 ? `+${Math.abs(change)}%` : '0%';
  return <span className={`tabular rounded-full px-2 py-0.5 text-xs font-semibold ${style}`}>{text}</span>;
}

export default function FileQueueItem({ item, onRemove }) {
  const { file, previewUrl, status, result, error } = item;
  const done = status === 'done' && result;
  const change = done ? percentChange(file.size, result.size) : 0;

  let dims = null;
  if (done && result.fromWidth) dims = `${result.fromWidth}×${result.fromHeight} → ${result.width}×${result.height} px`;
  else if (done && result.width) dims = `${result.width}×${result.height} px`;

  return (
    <li className="card flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
      <img src={previewUrl} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-surface-2 object-cover" />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink" title={file.name}>
          {file.name}
        </p>
        <div className="tabular mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
          {status === 'processing' && <span>Processing…</span>}
          {done && (
            <>
              <span>
                {formatBytes(file.size)} → <span className="font-semibold text-ink-2">{formatBytes(result.size)}</span>
              </span>
              <Pill change={change} />
              {dims && <span className="hidden sm:inline">· {dims}</span>}
            </>
          )}
          {status === 'error' && (
            <span className="flex items-center gap-1 text-err-ink">
              <CircleAlert size={13} /> {error}
            </span>
          )}
        </div>
        {done && result.note && <p className="mt-1 text-xs text-warn-ink">{result.note}</p>}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {status === 'processing' && <LoaderCircle size={20} className="animate-spin text-brand" aria-label="Processing" />}
        {done && (
          <button
            type="button"
            onClick={() => downloadBlob(result.blob, result.name)}
            aria-label={`Download ${result.name}`}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-b from-blue-500 to-brand px-3.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/15 transition-all hover:from-blue-500 hover:to-brand-hover active:scale-[0.97] sm:px-4"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Download</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${file.name}`}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <X size={18} />
        </button>
      </div>
    </li>
  );
}

import FileQueueItem from './FileQueueItem';
import { formatBytes, percentChange } from '../../utils/files';

export default function QueueList({ items, onRemove, onReset, showTotals = false }) {
  if (!items.length) return null;

  const done = items.filter((i) => i.status === 'done' && i.result);
  const totalOriginal = done.reduce((s, i) => s + i.file.size, 0);
  const totalNew = done.reduce((s, i) => s + i.result.size, 0);
  const saved = totalOriginal - totalNew;

  return (
    <section aria-label="Files" className="space-y-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <p className="tabular text-sm text-ink-2">
          <span className="font-semibold text-ink">
            {items.length} {items.length === 1 ? 'file' : 'files'}
          </span>
          {showTotals && done.length > 0 && saved > 0 && (
            <span className="ml-2 rounded-full bg-ok-soft px-2 py-0.5 text-xs font-semibold text-ok-ink">
              Saved {formatBytes(saved)} (−{percentChange(totalOriginal, totalNew)}%)
            </span>
          )}
        </p>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-sm font-medium text-ink-3 transition-colors hover:text-err-ink"
        >
          Clear all
        </button>
      </div>
      <ul className="space-y-3">
        {items.map((item) => (
          <FileQueueItem key={item.id} item={item} onRemove={onRemove} />
        ))}
      </ul>
    </section>
  );
}

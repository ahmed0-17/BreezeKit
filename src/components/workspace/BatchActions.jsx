import { useState } from 'react';
import { LoaderCircle, Package, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';
import { zipResults } from '../../utils/files';

export default function BatchActions({ items, onReset, zipName = 'breezekit-images.zip' }) {
  const [busy, setBusy] = useState(false);
  const ready = items.filter((i) => i.status === 'done' && i.result);

  if (ready.length < 2) return null;

  const download = async () => {
    setBusy(true);
    try {
      await zipResults(
        ready.map((i) => i.result),
        zipName
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-line bg-surface/95 p-2 shadow-2xl backdrop-blur-lg sm:gap-3 sm:pl-5">
        <span className="tabular hidden text-sm text-ink-2 sm:inline">
          <b className="font-semibold text-ink">{ready.length}</b> files ready
        </span>
        <Button onClick={download} disabled={busy}>
          {busy ? <LoaderCircle size={18} className="animate-spin" /> : <Package size={18} />}
          Download all as ZIP
        </Button>
        <Button variant="secondary" onClick={onReset}>
          <RotateCcw size={16} /> Reset
        </Button>
      </div>
    </div>
  );
}

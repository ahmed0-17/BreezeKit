import { useEffect, useMemo, useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import DropZone from '../components/workspace/DropZone';
import CutoutCard from '../components/workspace/CutoutCard';
import BatchActions from '../components/workspace/BatchActions';
import { ChoiceGrid, ColorField, OptionsPanel } from '../components/ui/Controls';
import { preloadBackgroundModel, useBackgroundRemoval } from '../hooks/useBackgroundRemoval';
import { useFileQueue, useReprocessOnChange } from '../hooks/useFileQueue';

const BACKGROUNDS = [
  { value: 'transparent', label: 'Transparent' },
  { value: 'white', label: 'White' },
  { value: 'black', label: 'Black' },
  { value: 'custom', label: 'Custom color' },
];

const FORMATS = [
  { value: 'image/png', label: 'PNG', sub: 'Best quality' },
  { value: 'image/webp', label: 'WebP', sub: 'Smaller file' },
  { value: 'image/jpeg', label: 'JPG', sub: 'Solid color only' },
];

export default function BackgroundRemoverPage() {
  const { process, progress } = useBackgroundRemoval();
  const { items, addFiles, reprocessAll, remove, reset } = useFileQueue(process, 1);

  useEffect(() => {
    try {
      if (!window.crossOriginIsolated && !sessionStorage.getItem('bk-iso')) {
        sessionStorage.setItem('bk-iso', '1');
        window.location.reload();
        return undefined;
      }
    } catch (e) {
      /* storage unavailable */
    }
    const t = setTimeout(preloadBackgroundModel, 800);
    return () => clearTimeout(t);
  }, []);

  const [bg, setBg] = useState('transparent');
  const [color, setColor] = useState('#2563eb');
  const [format, setFormat] = useState('image/png');

  const formats = bg === 'transparent' ? FORMATS.filter((f) => f.value !== 'image/jpeg') : FORMATS;
  const safeFormat = formats.some((f) => f.value === format) ? format : 'image/png';

  const options = useMemo(() => ({ bg, color, format: safeFormat }), [bg, color, safeFormat]);
  useReprocessOnChange(options, reprocessAll, 250);

  return (
    <ToolPageLayout toolKey="bgremove">
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-5">
          <DropZone onFiles={(files) => addFiles(files, options)} compact={items.length > 0} />

          {progress && (
            <div role="status" className="card flex items-center gap-3 border-brand/30 bg-brand-soft p-4">
              <LoaderCircle size={20} className="shrink-0 animate-spin text-brand" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">
                  {progress.phase === 'download' ? 'Downloading the AI model (first time only)' : 'Removing the background…'}
                </p>
                {progress.phase === 'download' ? (
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
                    <div className="h-full rounded-full bg-brand transition-[width] duration-300" style={{ width: `${progress.pct}%` }} />
                  </div>
                ) : (
                  <p className="mt-0.5 text-xs text-ink-3">Runs on your device. Your photo is never uploaded.</p>
                )}
              </div>
              {progress.phase === 'download' && <span className="tabular text-sm font-bold text-brand">{progress.pct}%</span>}
            </div>
          )}

          {items.length > 0 && (
            <section aria-label="Photos" className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <p className="text-sm font-semibold text-ink">
                  {items.length} {items.length === 1 ? 'photo' : 'photos'}
                </p>
                <button type="button" onClick={reset} className="cursor-pointer text-sm font-medium text-ink-3 transition-colors hover:text-err-ink">
                  Clear all
                </button>
              </div>
              <ul className="grid gap-4 xl:grid-cols-2">
                {items.map((item) => (
                  <CutoutCard key={item.id} item={item} onRemove={remove} />
                ))}
              </ul>
            </section>
          )}
        </div>

        <OptionsPanel title="Background">
          <ChoiceGrid label="Replace with" value={bg} onChange={setBg} options={BACKGROUNDS} cols={2} />
          {bg === 'custom' && <ColorField label="Pick a color" value={color} onChange={setColor} />}
          <ChoiceGrid label="Download as" value={safeFormat} onChange={setFormat} options={formats} cols={formats.length === 2 ? 2 : 3} />
          <p className="text-xs leading-relaxed text-ink-3">
            Tip: changing the background is instant. The AI only runs once per photo.
          </p>
        </OptionsPanel>
      </div>

      <BatchActions items={items} onReset={reset} zipName="breezekit-no-background.zip" />
    </ToolPageLayout>
  );
}

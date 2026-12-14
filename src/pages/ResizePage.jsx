import { useMemo, useState } from 'react';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import DropZone from '../components/workspace/DropZone';
import QueueList from '../components/workspace/QueueList';
import BatchActions from '../components/workspace/BatchActions';
import { CheckField, ChoiceGrid, NumberField, OptionsPanel, RangeField, Segmented } from '../components/ui/Controls';
import { useCanvasEngine } from '../hooks/useCanvasEngine';
import { useFileQueue, useReprocessOnChange } from '../hooks/useFileQueue';

const FORMATS = [
  { value: 'original', label: 'Original', sub: 'Keep format' },
  { value: 'image/jpeg', label: 'JPG', sub: 'Photos' },
  { value: 'image/png', label: 'PNG', sub: 'Lossless' },
  { value: 'image/webp', label: 'WebP', sub: 'Smallest' },
];

const PRESETS = [
  { value: '1920', label: 'Full HD', sub: '1920 px wide' },
  { value: '1280', label: 'HD', sub: '1280 px wide' },
  { value: '1080', label: 'Social post', sub: '1080 px wide' },
  { value: '400', label: 'Thumbnail', sub: '400 px wide' },
];

const MODES = [
  { value: 'dimensions', label: 'Pixels' },
  { value: 'percent', label: 'Percentage' },
];

export default function ResizePage() {
  const engine = useCanvasEngine();
  const { items, addFiles, reprocessAll, remove, reset } = useFileQueue(engine.resize);

  const [mode, setMode] = useState('dimensions');
  const [width, setWidth] = useState('1280');
  const [height, setHeight] = useState('');
  const [lock, setLock] = useState(true);
  const [percent, setPercent] = useState(50);
  const [format, setFormat] = useState('original');
  const [quality, setQuality] = useState(92);

  const options = useMemo(
    () => ({ mode, width, height, lock, percent, format, quality: quality / 100 }),
    [mode, width, height, lock, percent, format, quality]
  );

  useReprocessOnChange(options, reprocessAll);

  const missingSize = mode === 'dimensions' && !Number(width) && !Number(height);

  return (
    <ToolPageLayout toolKey="resize">
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-5">
          <DropZone onFiles={(files) => addFiles(files, options)} compact={items.length > 0} />
          <QueueList items={items} onRemove={remove} onReset={reset} />
        </div>

        <OptionsPanel title="Resize settings">
          <Segmented label="Resize by" value={mode} onChange={setMode} options={MODES} />

          {mode === 'dimensions' ? (
            <>
              <ChoiceGrid
                label="Quick sizes"
                value={height ? '' : width}
                onChange={(v) => {
                  setWidth(v);
                  setHeight('');
                }}
                options={PRESETS}
                cols={2}
              />
              <div className="flex gap-3">
                <NumberField label="Width" value={width} onChange={setWidth} placeholder="Auto" />
                <NumberField label="Height" value={height} onChange={setHeight} placeholder="Auto" />
              </div>
              <CheckField label="Lock aspect ratio" checked={lock} onChange={setLock} />
              {missingSize && <p className="text-xs font-medium text-err-ink">Enter a width or a height to resize.</p>}
            </>
          ) : (
            <RangeField label="Scale" value={percent} min={5} max={200} onChange={setPercent} />
          )}

          <ChoiceGrid label="Output format" value={format} onChange={setFormat} options={FORMATS} cols={2} />
          <RangeField label="Quality (JPG & WebP)" value={quality} min={10} max={100} onChange={setQuality} />
        </OptionsPanel>
      </div>

      <BatchActions items={items} onReset={reset} zipName="breezekit-resized.zip" />
    </ToolPageLayout>
  );
}

import { useMemo, useState } from 'react';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import DropZone, { ACCEPT_ALL } from '../components/workspace/DropZone';
import QueueList from '../components/workspace/QueueList';
import BatchActions from '../components/workspace/BatchActions';
import { ChoiceGrid, ColorField, OptionsPanel, RangeField } from '../components/ui/Controls';
import { useCanvasEngine } from '../hooks/useCanvasEngine';
import { useFileQueue, useReprocessOnChange } from '../hooks/useFileQueue';

const TARGETS = [
  { value: 'image/jpeg', label: 'JPG', sub: 'Photos' },
  { value: 'image/png', label: 'PNG', sub: 'Lossless' },
  { value: 'image/webp', label: 'WebP', sub: 'Smallest' },
];

export default function ConvertPage({ variant }) {
  const engine = useCanvasEngine();
  const { items, addFiles, reprocessAll, remove, reset } = useFileQueue(engine.convert);

  const [mime, setMime] = useState(variant ? variant.to : 'image/webp');
  const [quality, setQuality] = useState(90);
  const [background, setBackground] = useState('#ffffff');

  const options = useMemo(() => ({ mime, quality: quality / 100, background }), [mime, quality, background]);

  useReprocessOnChange(options, reprocessAll);

  return (
    <ToolPageLayout toolKey={variant ? variant.key : 'convert'}>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-5">
          <DropZone accept={variant ? [variant.from] : ACCEPT_ALL} onFiles={(files) => addFiles(files, options)} compact={items.length > 0} />
          <QueueList items={items} onRemove={remove} onReset={reset} />
        </div>

        <OptionsPanel title="Conversion settings">
          <ChoiceGrid label="Convert to" value={mime} onChange={setMime} options={TARGETS} cols={3} />
          {mime !== 'image/png' && <RangeField label="Quality" value={quality} min={10} max={100} onChange={setQuality} />}
          {mime === 'image/jpeg' && <ColorField label="Background for transparent areas" value={background} onChange={setBackground} />}
          <p className="text-xs leading-relaxed text-ink-3">
            Changing the format or quality converts every image in the list again.
          </p>
        </OptionsPanel>
      </div>

      <BatchActions items={items} onReset={reset} zipName="breezekit-converted.zip" />
    </ToolPageLayout>
  );
}

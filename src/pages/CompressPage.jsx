import { useMemo, useState } from 'react';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import DropZone from '../components/workspace/DropZone';
import QueueList from '../components/workspace/QueueList';
import BatchActions from '../components/workspace/BatchActions';
import { ChoiceGrid, OptionsPanel, RangeField } from '../components/ui/Controls';
import { useCompressor } from '../hooks/useCompressor';
import { useFileQueue, useReprocessOnChange } from '../hooks/useFileQueue';

const FORMATS = [
  { value: 'original', label: 'Original', sub: 'Keep format' },
  { value: 'image/webp', label: 'WebP', sub: 'Smallest' },
  { value: 'image/jpeg', label: 'JPG', sub: 'Compatible' },
];

const DIMENSIONS = [
  { value: '0', label: 'Original', sub: 'No resizing' },
  { value: '3840', label: '4K', sub: '3840 px' },
  { value: '2560', label: 'Quad HD', sub: '2560 px' },
  { value: '1920', label: 'Full HD', sub: '1920 px' },
  { value: '1280', label: 'HD', sub: '1280 px' },
  { value: '1024', label: 'Web', sub: '1024 px' },
];

export default function CompressPage({ variant }) {
  const compress = useCompressor();
  const { items, addFiles, reprocessAll, remove, reset } = useFileQueue(compress);

  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState('original');
  const [maxDimension, setMaxDimension] = useState('0');

  const options = useMemo(
    () => ({ quality: quality / 100, format, maxDimension: Number(maxDimension) }),
    [quality, format, maxDimension]
  );

  useReprocessOnChange(options, reprocessAll);

  return (
    <ToolPageLayout toolKey={variant ? variant.key : 'compress'}>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-5">
          <DropZone accept={variant ? variant.accept : undefined} onFiles={(files) => addFiles(files, options)} compact={items.length > 0} />
          <QueueList items={items} onRemove={remove} onReset={reset} showTotals />
        </div>

        <OptionsPanel title="Compression settings">
          <RangeField label="Quality" value={quality} min={10} max={100} onChange={setQuality} />
          <ChoiceGrid label="Output format" value={format} onChange={setFormat} options={FORMATS} cols={3} />
          <ChoiceGrid label="Max width / height" value={maxDimension} onChange={setMaxDimension} options={DIMENSIONS} cols={2} />
          <p className="text-xs leading-relaxed text-ink-3">
            Changing a setting re-compresses every image in the list automatically. PNG files shrink most when converted to WebP or JPG.
          </p>
        </OptionsPanel>
      </div>

      <BatchActions items={items} onReset={reset} zipName="breezekit-compressed.zip" />
    </ToolPageLayout>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, CircleAlert, FileText, LoaderCircle, X } from 'lucide-react';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import DropZone from '../components/workspace/DropZone';
import Button from '../components/ui/Button';
import { ChoiceGrid, OptionsPanel, Segmented } from '../components/ui/Controls';
import { renderImage } from '../hooks/useCanvasEngine';
import { downloadBlob, formatBytes } from '../utils/files';

let counter = 0;

const PAPER = { a4: [595.28, 841.89], letter: [612, 792] };
const MARGINS = { none: 0, small: 20, medium: 36 };

const SIZES = [
  { value: 'a4', label: 'A4', sub: '210×297 mm' },
  { value: 'letter', label: 'Letter', sub: '8.5×11 in' },
  { value: 'fit', label: 'Fit', sub: 'Image size' },
];
const ORIENTATIONS = [
  { value: 'auto', label: 'Auto' },
  { value: 'portrait', label: 'Portrait' },
  { value: 'landscape', label: 'Landscape' },
];
const MARGIN_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
];

async function buildPdf(files, { size, orientation, margin }, onProgress) {
  const { jsPDF } = await import('jspdf');
  let doc = null;

  for (let i = 0; i < files.length; i += 1) {
    const { blob, width, height } = await renderImage(files[i].file, {
      mime: 'image/jpeg',
      quality: 0.92,
      background: '#ffffff',
      maxSide: 3600,
    });
    const bytes = new Uint8Array(await blob.arrayBuffer());

    let pageW;
    let pageH;
    let x = 0;
    let y = 0;
    let w;
    let h;

    if (size === 'fit') {
      pageW = width * 0.75;
      pageH = height * 0.75;
      w = pageW;
      h = pageH;
    } else {
      const [paperW, paperH] = PAPER[size];
      const landscape = orientation === 'auto' ? width > height : orientation === 'landscape';
      pageW = landscape ? paperH : paperW;
      pageH = landscape ? paperW : paperH;
      const m = MARGINS[margin];
      const scale = Math.min((pageW - 2 * m) / width, (pageH - 2 * m) / height);
      w = width * scale;
      h = height * scale;
      x = (pageW - w) / 2;
      y = (pageH - h) / 2;
    }

    const orient = pageW > pageH ? 'landscape' : 'portrait';
    if (!doc) doc = new jsPDF({ orientation: orient, unit: 'pt', format: [pageW, pageH], compress: true });
    else doc.addPage([pageW, pageH], orient);
    doc.addImage(bytes, 'JPEG', x, y, w, h);
    onProgress(i + 1);
  }

  return doc.output('blob');
}

export default function ImageToPdfPage({ variant }) {
  const [files, setFiles] = useState([]);
  const filesRef = useRef(files);
  filesRef.current = files;

  const [size, setSize] = useState('a4');
  const [orientation, setOrientation] = useState('auto');
  const [margin, setMargin] = useState('small');
  const [state, setState] = useState({ status: 'idle', progress: 0, message: '' });

  useEffect(
    () => () => {
      filesRef.current.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    },
    []
  );

  const add = (list) => {
    const fresh = list.map((file) => ({ id: `p${(counter += 1)}`, file, previewUrl: URL.createObjectURL(file) }));
    setFiles((prev) => [...prev, ...fresh]);
    setState({ status: 'idle', progress: 0, message: '' });
  };

  const remove = (id) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const move = (index, delta) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const clear = () => {
    filesRef.current.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    setFiles([]);
    setState({ status: 'idle', progress: 0, message: '' });
  };

  const create = async () => {
    setState({ status: 'working', progress: 0, message: '' });
    try {
      const blob = await buildPdf(files, { size, orientation, margin }, (progress) =>
        setState({ status: 'working', progress, message: '' })
      );
      downloadBlob(blob, 'breezekit-images.pdf');
      setState({ status: 'done', progress: files.length, message: `PDF created — ${formatBytes(blob.size)}` });
    } catch (e) {
      setState({ status: 'error', progress: 0, message: e?.message || 'Could not create the PDF' });
    }
  };

  const working = state.status === 'working';
  const fit = size === 'fit';

  return (
    <ToolPageLayout toolKey={variant ? variant.key : 'pdf'}>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-5">
          <DropZone accept={variant ? variant.accept : undefined} onFiles={add} compact={files.length > 0} />

          {files.length > 0 && (
            <section aria-label="Pages" className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <p className="tabular text-sm font-semibold text-ink">
                  {files.length} {files.length === 1 ? 'page' : 'pages'}
                </p>
                <button
                  type="button"
                  onClick={clear}
                  disabled={working}
                  className="cursor-pointer text-sm font-medium text-ink-3 transition-colors hover:text-err-ink disabled:opacity-50"
                >
                  Clear all
                </button>
              </div>

              <ol className="space-y-3">
                {files.map((f, i) => (
                  <li key={f.id} className="card flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
                    <span className="tabular w-5 shrink-0 text-center text-xs font-semibold text-ink-3">{i + 1}</span>
                    <img src={f.previewUrl} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-surface-2 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink" title={f.file.name}>
                        {f.file.name}
                      </p>
                      <p className="tabular mt-1 text-xs text-ink-3">{formatBytes(f.file.size)}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <IconButton label="Move up" disabled={i === 0 || working} onClick={() => move(i, -1)}>
                        <ArrowUp size={18} />
                      </IconButton>
                      <IconButton label="Move down" disabled={i === files.length - 1 || working} onClick={() => move(i, 1)}>
                        <ArrowDown size={18} />
                      </IconButton>
                      <IconButton label={`Remove ${f.file.name}`} disabled={working} onClick={() => remove(f.id)}>
                        <X size={18} />
                      </IconButton>
                    </div>
                  </li>
                ))}
              </ol>

              <Button size="lg" className="w-full" onClick={create} disabled={working}>
                {working ? <LoaderCircle size={20} className="animate-spin" /> : <FileText size={20} />}
                {working ? `Creating PDF… ${state.progress}/${files.length}` : 'Create PDF'}
              </Button>

              {state.status === 'done' && (
                <p role="status" className="rounded-xl bg-ok-soft p-3 text-sm font-medium text-ok-ink">
                  {state.message}
                </p>
              )}
              {state.status === 'error' && (
                <p role="alert" className="flex items-start gap-2 rounded-xl bg-err-soft p-3 text-sm text-err-ink">
                  <CircleAlert size={16} className="mt-0.5 shrink-0" /> {state.message}
                </p>
              )}
            </section>
          )}
        </div>

        <OptionsPanel title="PDF settings">
          <ChoiceGrid label="Page size" value={size} onChange={setSize} options={SIZES} cols={3} />
          {!fit && (
            <>
              <Segmented label="Orientation" value={orientation} onChange={setOrientation} options={ORIENTATIONS} />
              <Segmented label="Margin" value={margin} onChange={setMargin} options={MARGIN_OPTIONS} />
            </>
          )}
          <p className="text-xs leading-relaxed text-ink-3">
            {fit
              ? 'Each page matches its image exactly, with no borders.'
              : 'Images are scaled to fit the page without being cropped or stretched.'}
          </p>
        </OptionsPanel>
      </div>
    </ToolPageLayout>
  );
}

function IconButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      {...props}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

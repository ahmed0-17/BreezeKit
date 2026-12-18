import { useEffect, useRef, useState } from 'react';
import { FileUp, LoaderCircle, ScanSearch, ShieldCheck } from 'lucide-react';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import Button from '../components/ui/Button';
import { Segmented } from '../components/ui/Controls';
import RolePicker, { TextArea } from '../components/review/RolePicker';
import ReportView from '../components/review/ReportView';
import { OTHER_ROLE } from '../data/roles';
import { analyzeCv, cvReportText } from '../lib/analysis/cv';
import { extractTextFromFile, prefetchPdfEngine } from '../lib/extractText';

const SOURCES = [
  { value: 'upload', label: 'Upload file' },
  { value: 'paste', label: 'Paste text' },
];

export default function CvReviewerPage() {
  useEffect(() => {
    prefetchPdfEngine();
  }, []);

  const [role, setRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [level, setLevel] = useState('junior');
  const [source, setSource] = useState('upload');
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [reading, setReading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [report, setReport] = useState(null);
  const [over, setOver] = useState(false);
  const inputRef = useRef(null);
  const topRef = useRef(null);

  const roleReady = role && (role !== OTHER_ROLE || customRole.trim());

  const readFile = async (file) => {
    if (!file) return;
    setError('');
    setReading(true);
    try {
      const extracted = await extractTextFromFile(file, { maxPages: 5 });
      setText(extracted);
      setFileName(file.name);
    } catch (e) {
      setText('');
      setFileName('');
      setError(e?.message || 'Could not read this file. Try pasting your CV text instead.');
    } finally {
      setReading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const analyze = () => {
    setSubmitted(true);
    setError('');
    if (!roleReady) return;
    if (text.trim().length < 80) {
      setError('Add your CV first. Upload a PDF, DOCX or TXT file, or paste at least a few lines of text.');
      return;
    }
    try {
      const result = analyzeCv({ text, role, customRole, level });
      setReport(result);
      requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch {
      setError('Something went wrong while reviewing your CV. Please try pasting the text instead.');
    }
  };

  const reset = () => {
    setReport(null);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <ToolPageLayout toolKey="cv">
      <div ref={topRef} className="scroll-mt-24" />
      {report ? (
        <ReportView report={report} summaryText={() => cvReportText(report)} onReset={reset} resetLabel="Edit & review again" />
      ) : (
        <div className="card mx-auto max-w-3xl space-y-6 p-5 sm:p-8">
          <RolePicker
            role={role}
            onRole={setRole}
            customRole={customRole}
            onCustomRole={setCustomRole}
            level={level}
            onLevel={setLevel}
            showError={submitted}
          />

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-ink">Your CV</span>
              <div className="w-56">
                <Segmented value={source} onChange={setSource} options={SOURCES} label="" />
              </div>
            </div>

            {source === 'upload' && (
              <>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setOver(true);
                  }}
                  onDragLeave={() => setOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setOver(false);
                    readFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`flex flex-col items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
                    over ? 'border-brand bg-brand-soft' : 'border-line bg-surface-2'
                  }`}
                >
                  {reading ? (
                    <LoaderCircle size={28} className="animate-spin text-brand" aria-label="Reading file" />
                  ) : (
                    <FileUp size={28} className="text-brand" aria-hidden="true" />
                  )}
                  <p className="mt-3 text-sm font-semibold text-ink">{fileName ? fileName : 'Drop your CV here'}</p>
                  <p className="mt-1 text-xs text-ink-3">PDF, DOCX or TXT · up to 10 MB · read in your browser</p>
                  <Button variant="secondary" size="sm" className="mt-4" disabled={reading} onClick={() => inputRef.current?.click()}>
                    {fileName ? 'Choose another file' : 'Choose file'}
                  </Button>
                  <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                    className="sr-only"
                    aria-label="Upload CV file"
                    onChange={(e) => readFile(e.target.files?.[0])}
                  />
                </div>
                {text && (
                  <p className="text-xs text-ok-ink">
                    Text extracted ({text.length.toLocaleString()} characters). You can check or edit it under "Paste text".
                  </p>
                )}
              </>
            )}

            {source === 'paste' && (
              <TextArea
                label="Paste your CV text"
                value={text}
                onChange={(v) => {
                  setText(v);
                  setFileName('');
                }}
                rows={12}
                maxLength={60000}
                placeholder="Paste the full text of your CV here…"
              />
            )}
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-err-soft px-4 py-3 text-sm font-medium text-err-ink">
              {error}
            </p>
          )}

          <Button size="lg" className="w-full" onClick={analyze} disabled={reading}>
            <ScanSearch size={18} /> Review my CV
          </Button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-3">
            <ShieldCheck size={14} className="text-ok" /> Your CV never leaves your device. Nothing is uploaded or stored.
          </p>
        </div>
      )}
    </ToolPageLayout>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Check, CircleCheck, Copy, FileUp, LoaderCircle, ScanSearch, ShieldCheck, Sparkles } from 'lucide-react';
import { extractTextFromFile, prefetchPdfEngine } from '../lib/extractText';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import Button from '../components/ui/Button';
import RolePicker from '../components/review/RolePicker';
import ReportView from '../components/review/ReportView';
import { OTHER_ROLE } from '../data/roles';
import { analyzeLinkedIn, linkedInReportText } from '../lib/analysis/linkedin';
import { detectRole, parseLinkedInUrl, parseProfile } from '../lib/analysis/linkedinParse';

function HeadlineIdeas({ headlines }) {
  const [copied, setCopied] = useState(-1);
  const copy = async (text, i) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(i);
      setTimeout(() => setCopied(-1), 1600);
    } catch {
      setCopied(-1);
    }
  };
  return (
    <section className="card p-5 sm:p-6">
      <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
        <Sparkles size={20} className="text-brand" /> Headline templates to try
      </h3>
      <p className="mt-1 text-sm text-ink-3">Starting points built from your role and skills. Edit them so they are true to you.</p>
      <ul className="mt-4 space-y-3">
        {headlines.map((h, i) => (
          <li key={h} className="flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-3.5">
            <p className="min-w-0 flex-1 break-words text-sm font-medium text-ink">{h}</p>
            <button
              type="button"
              onClick={() => copy(h, i)}
              aria-label="Copy headline"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-surface hover:text-brand"
            >
              {copied === i ? <Check size={16} className="text-ok" /> : <Copy size={16} />}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Extras({ report }) {
  const r = report.read;
  return (
    <>
      <HeadlineIdeas headlines={report.headlines} />
      <section className="card p-5 sm:p-6">
        <h3 className="text-lg font-bold text-ink">What we read from your profile</h3>
        <dl className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-ink-3">Headline</dt>
            <dd className="break-words font-medium text-ink">{r.headline || 'Not found'}</dd>
          </div>
          <div>
            <dt className="text-ink-3">About</dt>
            <dd className="font-medium text-ink">{r.aboutChars ? `${r.aboutChars} characters` : 'Not found'}</dd>
          </div>
          <div>
            <dt className="text-ink-3">Skills</dt>
            <dd className="font-medium text-ink">{r.skills || 'Not found'}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-ink-3">Sections found</dt>
            <dd className="font-medium capitalize text-ink">{r.sections.length ? r.sections.join(', ') : 'None'}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-ink-3">If something looks wrong, download a fresh PDF from your profile and run the review again.</p>
      </section>
      <section className="card p-5 sm:p-6">
        <h3 className="text-lg font-bold text-ink">Check these manually</h3>
        <p className="mt-1 text-sm text-ink-3">LinkedIn's PDF does not include these, so they are not in your score.</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
          {report.manual.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default function LinkedInReviewerPage() {
  const [role, setRole] = useState('auto');
  const [customRole, setCustomRole] = useState('');
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [reading, setReading] = useState(false);
  const [over, setOver] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [report, setReport] = useState(null);
  const inputRef = useRef(null);
  const topRef = useRef(null);

  useEffect(() => {
    prefetchPdfEngine();
  }, []);

  const scrollTop = () => requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));

  const readFile = async (file) => {
    if (!file || reading) return;
    setError('');
    setReading(true);
    try {
      const extracted = await extractTextFromFile(file, { pdfOnly: true, maxPages: 10 });
      const profile = parseProfile(extracted);
      const looksRight = profile.pdfMode || /top skills/i.test(extracted);
      if (!looksRight) {
        throw new Error('This does not look like a LinkedIn profile PDF. Open your profile, click Resources → Save to PDF, and upload that file.');
      }
      setText(extracted);
      setFileName(file.name);
    } catch (e) {
      setText('');
      setFileName('');
      setError(e?.message || 'Could not read this file. Please download your profile PDF again and retry.');
    } finally {
      setReading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const analyze = () => {
    setSubmitted(true);
    setError('');
    if (role === OTHER_ROLE && !customRole.trim()) return;
    if (!text) {
      setError('Upload your LinkedIn profile PDF first (Resources → Save to PDF).');
      return;
    }
    try {
      const profile = parseProfile(text);
      let finalRole = role;
      let auto = false;
      if (role === 'auto') {
        finalRole = detectRole(profile);
        auto = true;
        if (!finalRole) {
          setError('We could not tell which role you are aiming for from your profile. Please pick your desired role from the list.');
          return;
        }
      }
      const info = parseLinkedInUrl(profile.linkedinUrl);
      setReport(analyzeLinkedIn({ role: finalRole, customRole, profile, urlInfo: info, autoDetected: auto, fromPdf: true }));
      scrollTop();
    } catch {
      setError('Something went wrong while reviewing this profile. Please download a fresh PDF from LinkedIn and try again.');
    }
  };

  const reset = () => {
    setReport(null);
    scrollTop();
  };

  return (
    <ToolPageLayout toolKey="linkedin">
      <div ref={topRef} className="scroll-mt-24" />
      {report ? (
        <ReportView
          report={report}
          summaryText={() => linkedInReportText(report)}
          onReset={reset}
          resetLabel="Review again"
          extra={<Extras report={report} />}
        />
      ) : (
        <div className="card mx-auto max-w-3xl space-y-6 p-5 sm:p-8">
          <div className="rounded-2xl border border-brand/25 bg-brand-soft p-4 text-sm text-ink-2">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <FileUp size={17} className="text-brand" /> How to get your profile PDF
            </p>
            <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 leading-relaxed">
              <li>Open your LinkedIn profile.</li>
              <li>Click <strong>Resources</strong> (or <strong>More</strong>) → <strong>Save to PDF</strong>.</li>
              <li>Upload the downloaded file below.</li>
            </ol>
          </div>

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
            className={`flex flex-col items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${over ? 'border-brand bg-brand-soft' : 'border-line bg-surface-2'}`}
          >
            {reading ? (
              <LoaderCircle size={28} className="animate-spin text-brand" aria-label="Reading file" />
            ) : fileName ? (
              <CircleCheck size={28} className="text-ok" aria-hidden="true" />
            ) : (
              <FileUp size={28} className="text-brand" aria-hidden="true" />
            )}
            <p className="mt-3 break-all text-sm font-semibold text-ink">{reading ? 'Reading your PDF…' : fileName || 'Drop your LinkedIn profile PDF here'}</p>
            <p className="mt-1 text-xs text-ink-3">PDF only · up to 10 MB · read in your browser, never uploaded</p>
            <Button variant="secondary" size="sm" className="mt-4" disabled={reading} onClick={() => inputRef.current?.click()}>
              {fileName ? 'Choose another PDF' : 'Choose PDF'}
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              aria-label="Upload LinkedIn profile PDF"
              onChange={(e) => readFile(e.target.files?.[0])}
            />
          </div>

          <RolePicker
            role={role}
            onRole={setRole}
            customRole={customRole}
            onCustomRole={setCustomRole}
            showError={submitted}
            autoLabel="Auto-detect from my profile"
            hideLevel
          />

          {error && (
            <p role="alert" className="rounded-xl bg-err-soft px-4 py-3 text-sm font-medium text-err-ink">
              {error}
            </p>
          )}

          <Button size="lg" className="w-full" onClick={analyze} disabled={reading}>
            <ScanSearch size={18} /> Review my profile
          </Button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-3">
            <ShieldCheck size={14} className="text-ok" /> Runs in your browser. We never ask for your LinkedIn login or link.
          </p>
        </div>
      )}
    </ToolPageLayout>
  );
}

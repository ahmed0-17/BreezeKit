import { useRef, useState } from 'react';
import { Check, ClipboardPaste, Copy, ExternalLink, FileUp, Link2, LoaderCircle, ScanSearch, ShieldCheck, Sparkles } from 'lucide-react';
import { Segmented } from '../components/ui/Controls';
import { extractTextFromFile } from '../lib/extractText';
import ToolPageLayout from '../components/layout/ToolPageLayout';
import Button from '../components/ui/Button';
import RolePicker, { TextArea, inputClass } from '../components/review/RolePicker';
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
        <p className="mt-3 text-xs text-ink-3">If something looks wrong, copy the full page again (scroll to the bottom first) and re-run the review.</p>
      </section>
      <section className="card p-5 sm:p-6">
        <h3 className="text-lg font-bold text-ink">Check these manually</h3>
        <p className="mt-1 text-sm text-ink-3">We cannot see images from text, so these are not in your score.</p>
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
  const [link, setLink] = useState('');
  const [role, setRole] = useState('auto');
  const [customRole, setCustomRole] = useState('');
  const [pasted, setPasted] = useState('');
  const [source, setSource] = useState('pdf');
  const [fileName, setFileName] = useState('');
  const [reading, setReading] = useState(false);
  const [over, setOver] = useState(false);
  const inputRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [report, setReport] = useState(null);
  const topRef = useRef(null);

  const scrollTop = () => requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  const urlInfo = parseLinkedInUrl(link);
  const linkBad = submitted && !!link.trim() && !urlInfo;

  const readFile = async (file) => {
    if (!file) return;
    setError('');
    setReading(true);
    try {
      const text = await extractTextFromFile(file);
      setPasted(text);
      setFileName(file.name);
    } catch (e) {
      setPasted('');
      setFileName('');
      setError(e?.message || 'Could not read this file. Try pasting your profile text instead.');
    } finally {
      setReading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const analyze = () => {
    setSubmitted(true);
    setError('');
    if (link.trim() && !urlInfo) return;
    if (role === OTHER_ROLE && !customRole.trim()) return;
    if (pasted.trim().length < 150) {
      setError(source === 'pdf' ? 'Upload your LinkedIn profile PDF first (Profile → More → Save to PDF).' : 'Paste your profile text first. Open your profile, press Ctrl+A then Ctrl+C, and paste it in the box.');
      return;
    }
    try {
      const profile = parseProfile(pasted);
      let finalRole = role;
      let auto = false;
      if (role === 'auto') {
        finalRole = detectRole(profile);
        auto = true;
        if (!finalRole) {
          setError('We could not tell which role you are aiming for. Please pick your desired role from the list.');
          return;
        }
      }
      const info = urlInfo || parseLinkedInUrl(profile.linkedinUrl);
      setReport(analyzeLinkedIn({ role: finalRole, customRole, profile, urlInfo: info, autoDetected: auto }));
      scrollTop();
    } catch {
      setError('Something went wrong while reviewing your profile. Please copy the page text again and retry.');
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
          <div>
            <label htmlFor="li-link" className="mb-2 block text-sm font-semibold text-ink">
              Your LinkedIn profile link <span className="font-normal text-ink-3">(optional with PDF)</span>
            </label>
            <div className="relative">
              <Link2 size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-4" aria-hidden="true" />
              <input
                id="li-link"
                type="url"
                inputMode="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://www.linkedin.com/in/your-name"
                aria-invalid={linkBad}
                className={`${inputClass} h-11 pl-10 ${linkBad ? 'border-err-ink' : ''}`}
              />
            </div>
            {linkBad && <p className="mt-1.5 text-xs font-medium text-err-ink">Enter a link like linkedin.com/in/your-name.</p>}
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

          <div>
            <p className="mb-2 text-sm font-semibold text-ink">Add your profile</p>
            <Segmented
              value={source}
              onChange={(v) => {
                setSource(v);
                setError('');
              }}
              options={[
                { value: 'pdf', label: 'Upload profile PDF' },
                { value: 'paste', label: 'Paste text' },
              ]}
            />
          </div>

          {source === 'pdf' ? (
            <div>
              <div className="rounded-2xl border border-brand/25 bg-brand-soft p-4 text-sm text-ink-2">
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <FileUp size={17} className="text-brand" /> Download your profile as PDF
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Open your LinkedIn profile, click <strong>Resources</strong> (or <strong>More</strong>) → <strong>Save to PDF</strong>, then upload that file here.
                  {urlInfo && (
                    <>
                      {' '}
                      <a href={urlInfo.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 font-medium text-brand underline">
                        Open my profile <ExternalLink size={12} />
                      </a>
                    </>
                  )}
                </p>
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
                className={`mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${over ? 'border-brand bg-brand-soft' : 'border-line bg-surface-2'}`}
              >
                {reading ? <LoaderCircle size={28} className="animate-spin text-brand" aria-label="Reading file" /> : <FileUp size={28} className="text-brand" aria-hidden="true" />}
                <p className="mt-3 text-sm font-semibold text-ink">{fileName || 'Drop your LinkedIn PDF here'}</p>
                <p className="mt-1 text-xs text-ink-3">PDF, DOCX or TXT · up to 10 MB · read in your browser</p>
                <Button variant="secondary" size="sm" className="mt-4" disabled={reading} onClick={() => inputRef.current?.click()}>
                  {fileName ? 'Choose another file' : 'Choose file'}
                </Button>
                <input
                  ref={inputRef}
                  type="file"
                  accept=".pdf,.docx,.txt,application/pdf,text/plain"
                  className="sr-only"
                  aria-label="Upload LinkedIn profile PDF"
                  onChange={(e) => readFile(e.target.files?.[0])}
                />
              </div>
              {pasted && fileName && <p className="mt-2 text-xs text-ok-ink">Text extracted ({pasted.length.toLocaleString()} characters).</p>}
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-brand/25 bg-brand-soft p-4 text-sm text-ink-2">
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <ClipboardPaste size={17} className="text-brand" /> Copy your profile text
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Open your profile, scroll to the bottom, press <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs font-semibold">Ctrl+A</kbd> then{' '}
                  <kbd className="rounded bg-surface px-1.5 py-0.5 text-xs font-semibold">Ctrl+C</kbd> (Cmd on Mac), and paste below.
                </p>
              </div>
              <TextArea
                label="Paste your profile text"
                value={pasted}
                onChange={(v) => {
                  setPasted(v);
                  setFileName('');
                }}
                rows={9}
                maxLength={60000}
                placeholder="Paste the copied profile page here…"
              />
            </>
          )}

          {error && (
            <p role="alert" className="rounded-xl bg-err-soft px-4 py-3 text-sm font-medium text-err-ink">
              {error}
            </p>
          )}

          <Button size="lg" className="w-full" onClick={analyze} disabled={reading}>
            <ScanSearch size={18} /> Review my profile
          </Button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-3">
            <ShieldCheck size={14} className="text-ok" /> Runs in your browser. We never ask for your LinkedIn login.
          </p>
        </div>
      )}
    </ToolPageLayout>
  );
}

import { useState } from 'react';
import { Check, CircleAlert, CircleCheck, CircleX, Copy, Lightbulb, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';

const TONE = {
  ok: { stroke: 'stroke-emerald-500', text: 'text-ok-ink', bar: 'bg-emerald-500', chip: 'bg-ok-soft text-ok-ink' },
  warn: { stroke: 'stroke-amber-500', text: 'text-warn-ink', bar: 'bg-amber-500', chip: 'bg-warn-soft text-warn-ink' },
  err: { stroke: 'stroke-red-500', text: 'text-err-ink', bar: 'bg-red-500', chip: 'bg-err-soft text-err-ink' },
};

const toneOf = (score) => (score >= 70 ? 'ok' : score >= 50 ? 'warn' : 'err');

const STATUS = {
  pass: { icon: CircleCheck, cls: 'text-ok' },
  warn: { icon: CircleAlert, cls: 'text-amber-500' },
  fail: { icon: CircleX, cls: 'text-red-500' },
};

export function ScoreRing({ score, size = 148 }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const tone = TONE[toneOf(score)];
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label={`Score ${score} out of 100`}>
        <circle cx="60" cy="60" r={r} fill="none" strokeWidth="10" className="stroke-line" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - score / 100)}
          className={`${tone.stroke} transition-[stroke-dashoffset] duration-700`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`tabular font-display text-4xl font-extrabold ${tone.text}`}>{score}</span>
        <span className="text-xs font-medium text-ink-3">out of 100</span>
      </div>
    </div>
  );
}

function CopyButton({ getText }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      setDone(false);
    }
  };
  return (
    <Button variant="secondary" size="sm" onClick={copy}>
      {done ? <Check size={15} className="text-ok" /> : <Copy size={15} />}
      {done ? 'Copied' : 'Copy summary'}
    </Button>
  );
}

function Chips({ items, tone, limit = 24 }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.slice(0, limit).map((k) => (
        <span key={k} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${TONE[tone].chip}`}>
          {k}
        </span>
      ))}
    </div>
  );
}

function CheckRow({ check }) {
  const S = STATUS[check.status];
  return (
    <li className="flex gap-3 py-3">
      <S.icon size={18} className={`mt-0.5 shrink-0 ${S.cls}`} aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{check.title}</p>
        {check.detail && <p className="mt-0.5 text-sm text-ink-3">{check.detail}</p>}
        {check.fix && <p className="mt-1 text-sm text-ink-2">→ {check.fix}</p>}
      </div>
    </li>
  );
}

function Insights({ data }) {
  if (!data) return null;
  const { weakBullets, strongBullets, roleFit, timeline, unproven, spelling } = data;
  const any = weakBullets.length || strongBullets.length || roleFit || timeline || unproven.length || spelling.length;
  if (!any) return null;
  return (
    <>
      {weakBullets.length > 0 && (
        <section className="card p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">Lines to rewrite</h3>
          <p className="mt-1 text-sm text-ink-3">Your weakest lines, with what to change in each.</p>
          <ul className="mt-4 space-y-3">
            {weakBullets.map((b) => (
              <li key={b.text} className="rounded-xl border border-line bg-surface-2 p-3.5">
                <p className="break-words text-sm font-medium text-ink">“{b.text.length > 220 ? `${b.text.slice(0, 217)}...` : b.text}”</p>
                <p className="mt-1.5 text-xs font-semibold text-warn-ink">{b.issues.join(' · ')}</p>
                {b.tips.map((t) => (
                  <p key={t} className="mt-1 text-sm text-ink-2">→ {t}</p>
                ))}
              </li>
            ))}
          </ul>
        </section>
      )}
      {strongBullets.length > 0 && (
        <section className="card p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">Your best lines (write more like these)</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
            {strongBullets.map((b) => (
              <li key={b} className="break-words">{b}</li>
            ))}
          </ul>
        </section>
      )}
      {(roleFit || timeline || unproven.length > 0 || spelling.length > 0) && (
        <section className="card space-y-4 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">Smart insights</h3>
          {roleFit && (
            <div>
              <p className="text-sm font-semibold text-ink-2">Roles your text matches best</p>
              <ul className="mt-2 space-y-1.5">
                {roleFit.best.map((r) => (
                  <li key={r.key} className="flex items-center gap-3 text-sm">
                    <span className="w-48 shrink-0 truncate text-ink-2">{r.label}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                      <span className="block h-full rounded-full bg-brand" style={{ width: `${Math.min(100, r.pct)}%` }} />
                    </span>
                    <span className="tabular w-10 text-right font-semibold text-ink">{r.pct}%</span>
                  </li>
                ))}
              </ul>
              {roleFit.betterElsewhere && (
                <p className="mt-2 text-sm text-warn-ink">
                  Your text fits {roleFit.betterElsewhere.label} ({roleFit.betterElsewhere.pct}%) more than your target role. Add the target role's keywords or consider that role.
                </p>
              )}
            </div>
          )}
          {timeline && (
            <p className="text-sm text-ink-2">
              <span className="font-semibold text-ink">Timeline:</span> about {timeline.years} year{timeline.years === 1 ? '' : 's'} of dated experience across {timeline.count} entr{timeline.count === 1 ? 'y' : 'ies'}
              {timeline.gaps.length ? `, with ${timeline.gaps.length} gap${timeline.gaps.length === 1 ? '' : 's'} of 6+ months` : ', no gaps found'}.
            </p>
          )}
          {unproven.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-ink-2">Skills listed but not shown in your experience</p>
              <Chips items={unproven} tone="warn" />
            </div>
          )}
          {spelling.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-ink-2">Spelling and capitalization</p>
              <ul className="text-sm text-ink-2">
                {spelling.map((t) => (
                  <li key={t.found}>{t.found} → <span className="font-semibold text-ink">{t.correct}</span></li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </>
  );
}

export default function ReportView({ report, summaryText, onReset, extra, resetLabel = 'Review again' }) {
  const tone = TONE[report.grade.tone];
  const kw = report.keywords;

  return (
    <div className="space-y-6" aria-live="polite">
      <section className="card flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8">
        <ScoreRing score={report.overall} />
        <div className="min-w-0 flex-1 text-center sm:text-left">
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tone.chip}`}>
            {report.level ? `Level: ${report.level.label}` : report.grade.label}
          </span>
          {report.level && <p className="mt-2 text-sm font-medium text-ink-2">{report.level.sub}</p>}
          <h2 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">Score for {report.role || 'your target role'}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            Smart rule-based analysis, not a hiring decision. Fix the gaps below, then review again to see your score climb.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <CopyButton getText={summaryText} />
            <Button variant="ghost" size="sm" onClick={onReset}>
              <RotateCcw size={15} /> {resetLabel}
            </Button>
          </div>
        </div>
      </section>

      <section className="card p-5 sm:p-6">
        <h3 className="text-lg font-bold text-ink">Score breakdown</h3>
        <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {report.categories.map((c) => (
            <div key={c.key}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-ink-2">{c.label}</span>
                <span className={`tabular font-bold ${TONE[toneOf(c.score)].text}`}>{c.score}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-2" role="presentation">
                <div className={`h-full rounded-full ${TONE[toneOf(c.score)].bar} transition-[width] duration-700`} style={{ width: `${c.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {report.topFixes.length > 0 && (
        <section className="card p-5 sm:p-6">
          <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
            <Lightbulb size={20} className="text-amber-500" /> {report.level ? "What's missing or weak" : 'Fix these first'}
          </h3>
          <ol className="mt-3 divide-y divide-line">
            {report.topFixes.map((f, i) => (
              <li key={`${f.cat}-${f.title}`} className="flex gap-3 py-3">
                <span className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{f.title}</p>
                  {f.detail && <p className="mt-0.5 text-sm text-ink-3">{f.detail}</p>}
                  {f.fix && <p className="mt-1 text-sm text-ink-2">→ {f.fix}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <Insights data={report.insights} />

      {extra}

      {kw.total > 0 && (
        <section className="card space-y-5 p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">Keyword match</h3>
          {kw.total > 0 && (
            <>
              <div>
                <p className="mb-2 text-sm font-semibold text-ink-2">
                  Found ({kw.found.length}/{kw.total})
                </p>
                {kw.found.length ? <Chips items={kw.found} tone="ok" /> : <p className="text-sm text-ink-3">None of the expected keywords were found.</p>}
              </div>
              {kw.missing.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink-2">Missing, add the ones you truly have</p>
                  <Chips items={kw.missing} tone="warn" />
                </div>
              )}
            </>
          )}
        </section>
      )}

      {report.strengths.length > 0 && (
        <section className="card p-5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">What is already good</h3>
          <ul className="mt-2 divide-y divide-line">
            {report.strengths.map((s) => (
              <CheckRow key={`${s.cat}-${s.title}`} check={s} />
            ))}
          </ul>
        </section>
      )}

      <section className="card p-5 sm:p-6">
        <h3 className="text-lg font-bold text-ink">All checks</h3>
        <div className="mt-3 space-y-2">
          {report.categories.map((c) => (
            <details key={c.key} className="group rounded-xl border border-line px-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-ink">
                {c.label}
                <span className={`tabular rounded-full px-2 py-0.5 text-xs font-bold ${TONE[toneOf(c.score)].chip}`}>{c.score}</span>
              </summary>
              <ul className="divide-y divide-line border-t border-line">
                {c.checks.map((k) => (
                  <CheckRow key={k.title} check={k} />
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

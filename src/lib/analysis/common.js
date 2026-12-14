export const MAX_CHARS = 60000;

export const ACTION_VERBS = new Set(
  `achieved accelerated administered advised analyzed analysed architected assembled audited authored automated boosted built calculated championed collaborated configured conducted consolidated converted coordinated created customized cut debugged defined delivered deployed designed developed directed documented drove engineered enhanced established evaluated executed expanded facilitated forecasted formulated generated grew guided identified implemented improved increased initiated innovated instructed integrated introduced investigated launched led leveraged maintained managed mapped mentored merged migrated modeled modelled monitored negotiated onboarded operated optimized optimised orchestrated organised organized overhauled owned partnered pioneered planned prioritized produced programmed prototyped published recruited redesigned refactored reduced rebuilt researched resolved restructured reviewed revamped saved scaled scheduled secured shipped simplified simulated spearheaded standardized streamlined strengthened supervised supported tailored tested trained transformed translated upgraded validated visualized visualised won wrote`
    .split(/\s+/)
);

export const WEAK_PHRASES = [
  'responsible for',
  'worked on',
  'helped with',
  'helped to',
  'duties included',
  'tasked with',
  'involved in',
  'assisted with',
];

export const CLICHES = [
  'hard worker',
  'hardworking',
  'hard-working',
  'team player',
  'go-getter',
  'self-motivated',
  'detail-oriented',
  'detail oriented',
  'results-oriented',
  'results-driven',
  'think outside the box',
  'fast learner',
  'quick learner',
  'passionate',
  'dynamic',
  'synergy',
  'guru',
  'ninja',
  'rockstar',
  'motivated',
  'references available',
];

const STOPWORDS = new Set(
  `a about above after again against all also am an and any are as at be because been before being below between both but by can could did do does doing down during each few for from further had has have having he her here hers him his how i if in into is it its just may me more most must my no nor not now of off on once only or other our out over own per same she should so some such than that the their them then there these they this those through to too under until up us very was we were what when where which while who whom why will with within without would you your ability able across experience experienced including job knowledge looking need needs plus preferred required requirements responsibilities role skills strong team teams using work working years year including etc well new good great best candidate company position apply applicants responsible related relevant familiarity understanding excellent`.split(
    /\s+/
  )
);

const BULLET_RE = /^\s*[•●○◦▪■□►➢➤✔✓\-–—*·]\s*/;
const YEAR_RE = /\b(19|20)\d{2}\b/g;

export function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizeText(raw) {
  return String(raw || '')
    .replace(/\r\n?/g, '\n')
    .replace(/ /g, ' ')
    .replace(/[ \t]+/g, ' ')
    .slice(0, MAX_CHARS);
}

export function toLines(text) {
  return normalizeText(text)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

export function wordCount(text) {
  const m = String(text || '').match(/[\p{L}\p{N}][\p{L}\p{N}'’+#./-]*/gu);
  return m ? m.length : 0;
}

export function termRegex(term) {
  const short = term.length <= 2;
  return new RegExp(`(^|[^A-Za-z0-9+#])${escapeRegex(term)}($|[^A-Za-z0-9+#])`, short ? '' : 'i');
}

export function matchKeywords(text, keywords) {
  const found = [];
  const missing = [];
  for (const kw of keywords) {
    const hit = kw.variants.some((v) => termRegex(v).test(text));
    (hit ? found : missing).push(kw.label);
  }
  return { found, missing };
}

export function isBulletLine(line) {
  return BULLET_RE.test(line);
}

export function stripBullet(line) {
  return line.replace(BULLET_RE, '').trim();
}

export function firstWord(line) {
  const m = stripBullet(line).match(/^[A-Za-z]+/);
  return m ? m[0].toLowerCase() : '';
}

export function startsWithActionVerb(line) {
  return ACTION_VERBS.has(firstWord(line));
}

export function hasMetric(line) {
  const cleaned = line.replace(YEAR_RE, ' ').replace(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/gi, ' ');
  return /\d/.test(cleaned);
}

export function findPhrases(text, phrases) {
  const lower = text.toLowerCase();
  return phrases.filter((p) => lower.includes(p));
}

export function extractJdKeywords(jd, limit = 20) {
  const text = normalizeText(jd).toLowerCase();
  const counts = new Map();
  for (const tok of text.match(/[a-z][a-z0-9+#.]{1,24}/g) || []) {
    const t = tok.replace(/\.+$/, '');
    if (t.length < 3 || STOPWORDS.has(t) || /^\d/.test(t)) continue;
    counts.set(t, (counts.get(t) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .filter(([, n], i) => n >= 2 || i < 8)
    .slice(0, limit)
    .map(([t]) => ({ label: t, variants: [t] }));
}

export function gradeFor(score) {
  if (score >= 85) return { label: 'Excellent', tone: 'ok' };
  if (score >= 70) return { label: 'Good', tone: 'ok' };
  if (score >= 50) return { label: 'Needs work', tone: 'warn' };
  return { label: 'Weak', tone: 'err' };
}

export function statusFor(score) {
  if (score >= 0.8) return 'pass';
  if (score >= 0.45) return 'warn';
  return 'fail';
}

export function check(cat, weight, score, title, detail, fix) {
  const s = Math.max(0, Math.min(1, score));
  return { cat, weight, score: s, status: statusFor(s), title, detail, fix: s >= 0.8 ? '' : fix };
}

export function buildReport(categories, checks) {
  const cats = categories
    .map((c) => {
      const own = checks.filter((k) => k.cat === c.key);
      const total = own.reduce((s, k) => s + k.weight, 0);
      if (!total) return null;
      const score = (own.reduce((s, k) => s + k.weight * k.score, 0) / total) * 100;
      return { ...c, score: Math.round(score), checks: own };
    })
    .filter(Boolean);

  const weightSum = cats.reduce((s, c) => s + c.weight, 0) || 1;
  const overall = Math.round(cats.reduce((s, c) => s + (c.weight / weightSum) * c.score, 0));

  const catWeight = Object.fromEntries(cats.map((c) => [c.key, c.weight / weightSum]));
  const topFixes = checks
    .filter((k) => k.status !== 'pass')
    .map((k) => ({ ...k, impact: (1 - k.score) * k.weight * (catWeight[k.cat] || 0) }))
    .sort((a, b) => b.impact - a.impact)
    .slice(0, 6);

  const strengths = checks
    .filter((k) => k.status === 'pass')
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 4);

  return { overall, grade: gradeFor(overall), categories: cats, topFixes, strengths };
}

export function scoreRange(value, { min, idealMin, idealMax, max }) {
  if (value >= idealMin && value <= idealMax) return 1;
  if (value < idealMin) return value <= min ? 0 : (value - min) / (idealMin - min);
  return value >= max ? 0 : (max - value) / (max - idealMax);
}

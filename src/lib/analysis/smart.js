import { ROLES, roleKeywords } from '../../data/roles';
import { ACTION_VERBS, hasMetric, firstWord, matchKeywords, startsWithActionVerb, stripBullet, termRegex, wordCount } from './common';

const WEAK_OPENERS = [
  [/^(was |were )?responsible for\b/i, 'Led / Managed / Owned'],
  [/^worked (on|with)\b/i, 'Built / Developed / Improved'],
  [/^(helped|assisted)( with| to| in)?\b/i, 'Supported / Contributed to (and name the result)'],
  [/^(involved|participated) in\b/i, 'Contributed to / Delivered'],
  [/^(tasked|duties included)\b/i, 'Delivered / Executed'],
  [/^(handled|dealt with)\b/i, 'Managed / Resolved'],
  [/^(did|made|used)\b/i, 'Built / Designed / Implemented'],
];

const PASSIVE_RE = /\b(was|were|been|being|is|are)\s+(\w+ed|built|made|done|given|written|taken|run|led|chosen)\b(\s+by\b)?/i;

const CAPS = {
  javascript: 'JavaScript', typescript: 'TypeScript', github: 'GitHub', gitlab: 'GitLab', linkedin: 'LinkedIn',
  nodejs: 'Node.js', 'node js': 'Node.js', reactjs: 'React', 'react js': 'React', 'react.js': 'React', nextjs: 'Next.js',
  mongodb: 'MongoDB', mysql: 'MySQL', postgresql: 'PostgreSQL', postgres: 'PostgreSQL', tensorflow: 'TensorFlow',
  pytorch: 'PyTorch', 'scikit learn': 'scikit-learn', vscode: 'VS Code', 'ms excel': 'Microsoft Excel', powerbi: 'Power BI',
  'power bi': 'Power BI', wordpress: 'WordPress', youtube: 'YouTube', ios: 'iOS', 'html5': 'HTML5', 'css3': 'CSS3',
  restapi: 'REST API', 'rest api': 'REST API', graphql: 'GraphQL', fastapi: 'FastAPI', figma: 'Figma', docker: 'Docker',
  kubernetes: 'Kubernetes', aws: 'AWS', gcp: 'GCP', sql: 'SQL', nosql: 'NoSQL', api: 'API', ui: 'UI', ux: 'UX',
};
const CAPS_ALWAYS_LOWER_OK = new Set(['api', 'ui', 'ux', 'sql', 'aws', 'gcp', 'nosql', 'docker', 'kubernetes', 'figma', 'graphql', 'fastapi']);

const TYPOS = {
  recieve: 'receive', recieved: 'received', seperate: 'separate', definately: 'definitely', occured: 'occurred', occurence: 'occurrence',
  managment: 'management', developement: 'development', enviroment: 'environment', responsibilty: 'responsibility', sucessful: 'successful',
  succesful: 'successful', acheived: 'achieved', acheive: 'achieve', experiance: 'experience', expirience: 'experience', knowlege: 'knowledge',
  profesional: 'professional', proffesional: 'professional', langauge: 'language', laguage: 'language', comunication: 'communication',
  comunicate: 'communicate', apllication: 'application', applicaton: 'application', sofware: 'software', prgramming: 'programming',
  programing: 'programming', databse: 'database', datbase: 'database', desing: 'design', leadrship: 'leadership', 'team work': 'teamwork',
  responsable: 'responsible', adress: 'address', beleive: 'believe', calender: 'calendar', collegue: 'colleague', wich: 'which', thier: 'their',
  tecnical: 'technical', technicial: 'technical', anaylsis: 'analysis', analyis: 'analysis', implmented: 'implemented', implemeted: 'implemented',
  intership: 'internship', internhip: 'internship', gradute: 'graduate', univercity: 'university', univeristy: 'university',
};

export function weakOpenerHint(line) {
  const t = stripBullet(line);
  for (const [re, hint] of WEAK_OPENERS) if (re.test(t)) return hint;
  return '';
}

export function scoreBullet(raw) {
  const text = stripBullet(raw);
  const words = wordCount(text);
  const issues = [];
  let score = 1;
  const hint = weakOpenerHint(text);
  if (hint) { issues.push('Weak opening phrase'); score -= 0.3; }
  else if (!startsWithActionVerb(text)) { issues.push('Does not start with an action verb'); score -= 0.2; }
  if (!hasMetric(text)) { issues.push('No number or measurable result'); score -= 0.3; }
  if (words < 7) { issues.push('Too short, add what and how'); score -= 0.2; }
  else if (words > 32) { issues.push('Too long, split or trim'); score -= 0.15; }
  if (PASSIVE_RE.test(text)) { issues.push('Passive voice'); score -= 0.15; }
  if (/\b(etc\.?|and so on|various|several things|many things|a lot of)\b/i.test(text)) { issues.push('Vague wording'); score -= 0.15; }
  if (!/[A-Za-z]/.test(text)) score = 0;
  return { text, words, issues, score: Math.max(0, score), hint };
}

function metricIdea(text) {
  if (/(accura|model|train|predict|classif|detect)/i.test(text)) return 'accuracy, F1, dataset size or inference time';
  if (/(api|backend|server|database|query|endpoint)/i.test(text)) return 'requests per second, latency, uptime or records handled';
  if (/(ui|frontend|react|website|web|page|design|figma)/i.test(text)) return 'page speed, users, conversion or screens delivered';
  if (/(sales|market|campaign|social|content|seo|lead)/i.test(text)) return 'leads, reach, conversion rate or revenue';
  if (/(team|manage|lead|mentor|train)/i.test(text)) return 'team size, people trained or projects delivered';
  if (/(test|bug|qa|quality)/i.test(text)) return 'bugs found, coverage % or release time';
  return 'users, % improvement, time saved or volume handled';
}

export function bulletInsights(bullets) {
  const scored = bullets.map(scoreBullet).filter((b) => b.words >= 3);
  const weak = scored
    .filter((b) => b.issues.length)
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
    .map((b) => {
      const tips = [];
      if (b.hint) tips.push(`Start with: ${b.hint}`);
      else if (b.issues.some((i) => i.startsWith('Does not start'))) tips.push('Start with a verb like Built, Led, Reduced or Launched');
      if (b.issues.includes('No number or measurable result')) tips.push(`Add a number: ${metricIdea(b.text)}`);
      if (b.issues.includes('Passive voice')) tips.push('Rewrite in active voice: say what you did');
      if (b.issues.includes('Vague wording')) tips.push('Replace vague words with the exact tool or result');
      if (b.issues.some((i) => i.startsWith('Too long'))) tips.push('Keep it under about 25 words');
      if (b.issues.some((i) => i.startsWith('Too short'))) tips.push('Add what you built, with what, and the outcome');
      return { text: b.text, issues: b.issues, tips };
    });
  const strong = scored.filter((b) => !b.issues.length).slice(0, 3).map((b) => b.text);

  const verbs = {};
  scored.forEach((b) => {
    const v = firstWord(b.text);
    if (ACTION_VERBS.has(v)) verbs[v] = (verbs[v] || 0) + 1;
  });
  const repeated = Object.entries(verbs).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([v, n]) => ({ verb: v, count: n }));

  const ing = scored.filter((b) => /^[A-Za-z]+ing\b/i.test(b.text)).length;
  const present = scored.filter((b) => /^[A-Za-z]{3,}s\b/i.test(b.text) && !/^(analysis|business|process|address|class|success|progress)/i.test(b.text) && !ACTION_VERBS.has(firstWord(b.text))).length;
  const past = scored.filter((b) => ACTION_VERBS.has(firstWord(b.text)) || /^[A-Za-z]+ed\b/i.test(b.text)).length;
  const tenseMix = scored.length >= 5 && (ing + present) / scored.length > 0.25 && past / scored.length > 0.25;
  const passive = scored.filter((b) => PASSIVE_RE.test(b.text)).length;

  return { scored, weak, strong, repeated, tenseMix, passive, avgScore: scored.length ? scored.reduce((s, b) => s + b.score, 0) / scored.length : 0 };
}

export function capitalizationIssues(text) {
  const out = [];
  for (const [bad, good] of Object.entries(CAPS)) {
    const re = new RegExp(`(^|[^A-Za-z0-9.])(${bad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[^A-Za-z0-9])`, 'g');
    let m;
    while ((m = re.exec(text))) {
      const found = m[2];
      if (found !== good && !(CAPS_ALWAYS_LOWER_OK.has(bad) && found === found.toUpperCase())) {
        if (found.toLowerCase() === good.toLowerCase() || bad !== good.toLowerCase()) {
          if (!out.some((o) => o.found === found)) out.push({ found, correct: good });
        }
      }
      if (out.length >= 8) return out;
    }
  }
  return out;
}

export function typoIssues(text) {
  const out = [];
  const lower = text.toLowerCase();
  for (const [bad, good] of Object.entries(TYPOS)) {
    if (new RegExp(`\\b${bad}\\b`).test(lower)) out.push({ found: bad, correct: good });
  }
  return out.slice(0, 8);
}

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const RANGE_RE = /\b(?:(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?\s+)?((?:19|20)\d{2})\s*(?:-|–|—|to)\s*(?:(?:(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?\s+)?((?:19|20)\d{2})|(present|current|now|ongoing|till date|to date))/gi;

export function timelineInsights(text, now = new Date()) {
  const ranges = [];
  let m;
  const re = new RegExp(RANGE_RE.source, 'gi');
  while ((m = re.exec(text))) {
    const sm = m[1] ? MONTHS[m[1].toLowerCase()] : 0;
    const start = Number(m[2]) * 12 + sm;
    let end;
    if (m[5]) end = now.getFullYear() * 12 + now.getMonth();
    else end = Number(m[4]) * 12 + (m[3] ? MONTHS[m[3].toLowerCase()] : 11);
    if (end >= start && end - start < 12 * 40) ranges.push([start, end, !!m[5]]);
  }
  if (!ranges.length) return { count: 0, months: 0, years: 0, gaps: [], current: false };
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const r of sorted) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
    else merged.push([...r]);
  }
  const months = merged.reduce((s, r) => s + (r[1] - r[0] + 1), 0);
  const gaps = [];
  for (let i = 1; i < merged.length; i += 1) {
    const g = merged[i][0] - merged[i - 1][1] - 1;
    if (g >= 6) gaps.push({ months: g, after: `${Math.floor(merged[i - 1][1] / 12)}` });
  }
  return { count: ranges.length, months, years: Math.round((months / 12) * 10) / 10, gaps, current: ranges.some((r) => r[2]) };
}

export function skillEvidence(skills, evidenceText) {
  const unproven = [];
  const proven = [];
  for (const s of skills) {
    const t = s.trim();
    if (t.length < 2 || t.length > 30) continue;
    (termRegex(t).test(evidenceText) ? proven : unproven).push(t);
  }
  return { proven, unproven };
}

export function roleFit(text, selectedKey) {
  const rows = Object.entries(ROLES).map(([key, r]) => {
    const kws = roleKeywords(key);
    const { found } = matchKeywords(text, kws);
    return { key, label: r.label, pct: kws.length ? Math.round((found.length / kws.length) * 100) : 0 };
  }).sort((a, b) => b.pct - a.pct);
  const selected = rows.find((r) => r.key === selectedKey) || null;
  const best = rows.slice(0, 3);
  const betterElsewhere = selected && best[0].key !== selectedKey && best[0].pct >= selected.pct + 15 ? best[0] : null;
  return { selected, best, betterElsewhere };
}

export function formatRisks(rawText) {
  const risks = [];
  if (/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(rawText)) risks.push('Emojis or symbols can break ATS parsing');
  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);
  const tabby = lines.filter((l) => / {3,}|\t/.test(l)).length;
  if (lines.length > 10 && tabby / lines.length > 0.25) risks.push('Columns or tables detected, ATS may read them out of order');
  const bulletKinds = new Set((rawText.match(/^[\s]*[•●○◦▪■►➢➤✔✓\-–—*·]/gm) || []).map((s) => s.trim()));
  if (bulletKinds.size > 2) risks.push('Mixed bullet symbols, use one style');
  const dateFmts = new Set();
  if (/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{4}/i.test(rawText)) dateFmts.add('month-name');
  if (/\b\d{1,2}\/\d{4}\b/.test(rawText)) dateFmts.add('numeric');
  if (/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/.test(rawText)) dateFmts.add('full-numeric');
  if (dateFmts.size > 1) risks.push('Mixed date formats, pick one (e.g. Jan 2024)');
  return risks;
}

export function writingChecks(clean) {
  return { caps: capitalizationIssues(clean), typos: typoIssues(clean) };
}

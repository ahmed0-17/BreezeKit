import { OTHER_ROLE, ROLES, roleKeywords, roleLabel } from '../../data/roles';
import {
  CLICHES,
  gradeFor,
  WEAK_PHRASES,
  buildReport,
  check,
  findPhrases,
  hasMetric,
  isBulletLine,
  matchKeywords,
  normalizeText,
  scoreRange,
  startsWithActionVerb,
  stripBullet,
  toLines,
  wordCount,
} from './common';
import { bulletInsights, formatRisks, roleFit, skillEvidence, timelineInsights, writingChecks } from './smart';

const SECTION_PATTERNS = {
  summary: /^(professional |career |personal )?(summary|profile|objective|statement)$|^about( me)?$|^career objective$/,
  experience: /^(work |professional |relevant |employment |career )?(experience|history)$|^internships?$|^work$/,
  education: /^(education|academic background|academic qualifications?|qualifications|academics)$/,
  skills: /^(technical |key |core |professional )?(skills|competencies)( & tools| and tools)?$|^technologies$|^tech stack$|^skills & tools$/,
  projects: /^(personal |academic |selected |key |notable )?projects?$/,
  certifications: /^(certifications?|certificates?|licenses?|courses?|training|courses & certifications)$/,
  achievements: /^(achievements?|awards?|honou?rs|accomplishments?)$/,
};

const LEVEL_RULES = {
  student: { words: { min: 150, idealMin: 250, idealMax: 650, max: 1000 }, metrics: 0.15 },
  junior: { words: { min: 200, idealMin: 350, idealMax: 750, max: 1100 }, metrics: 0.25 },
  mid: { words: { min: 250, idealMin: 450, idealMax: 900, max: 1300 }, metrics: 0.3 },
  senior: { words: { min: 300, idealMin: 550, idealMax: 1100, max: 1500 }, metrics: 0.35 },
};

function normalizeHeading(line) {
  return line.toLowerCase().replace(/[:：]+$/, '').replace(/[^a-z& ]/g, '').replace(/\s+/g, ' ').trim();
}

function detectSections(lines) {
  const found = {};
  const order = [];
  lines.forEach((line, i) => {
    if (line.length > 40) return;
    const h = normalizeHeading(line);
    if (!h) return;
    for (const [name, re] of Object.entries(SECTION_PATTERNS)) {
      if (re.test(h)) {
        if (!(name in found)) found[name] = i;
        order.push({ name, index: i });
        break;
      }
    }
  });
  return { found, order };
}

function sectionLines(lines, order, name) {
  const idx = order.findIndex((s) => s.name === name);
  if (idx === -1) return [];
  const start = order[idx].index + 1;
  const end = idx + 1 < order.length ? order[idx + 1].index : lines.length;
  return lines.slice(start, end);
}

export function analyzeCv({ text, role, customRole, level }) {
  const clean = normalizeText(text);
  const lines = toLines(clean);
  const words = wordCount(clean);
  const rules = LEVEL_RULES[level] || LEVEL_RULES.junior;
  const roleInfo = ROLES[role];
  const label = roleLabel(role, customRole);
  const isTech = !!roleInfo?.tech;

  const { found: sections, order } = detectSections(lines);
  const sectionCount = Object.keys(sections).length;

  const expLines = [...sectionLines(lines, order, 'experience'), ...sectionLines(lines, order, 'projects')];
  const bulletPool = lines.filter(isBulletLine).map(stripBullet);
  const fallbackPool = expLines.filter((l) => wordCount(l) >= 6).map(stripBullet);
  const bullets = (bulletPool.length >= 3 ? bulletPool : fallbackPool).filter((l) => wordCount(l) >= 4);

  const email = clean.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  const phone = clean.match(/(\+?\d[\d\s().-]{8,}\d)/);
  const linkedin = /linkedin\.com\/(in|pub)\/[\w-]+/i.test(clean);
  const github = /github\.com\/[\w-]+/i.test(clean);
  const website = /(https?:\/\/|www\.)[\w.-]+\.[a-z]{2,}/i.test(clean.replace(/linkedin\.com\S*/gi, '').replace(/github\.com\S*/gi, ''));

  const sensitive = [];
  if (/\b\d{5}-\d{7}-\d\b/.test(clean) || /\bcnic\b/i.test(clean)) sensitive.push('national ID / CNIC');
  if (/\b(date of birth|d\.?o\.?b\.?)\b/i.test(clean)) sensitive.push('date of birth');
  if (/\bmarital status\b/i.test(clean)) sensitive.push('marital status');
  if (/\bfather'?s? name\b/i.test(clean)) sensitive.push("father's name");
  if (/\b(religion|passport (no|number))\b/i.test(clean)) sensitive.push('religion / passport number');

  const metricBullets = bullets.filter(hasMetric).length;
  const verbBullets = bullets.filter(startsWithActionVerb).length;
  const metricRatio = bullets.length ? metricBullets / bullets.length : 0;
  const verbRatio = bullets.length ? verbBullets / bullets.length : 0;
  const avgBulletWords = bullets.length ? bullets.reduce((s, b) => s + wordCount(b), 0) / bullets.length : 0;

  const weak = findPhrases(clean, WEAK_PHRASES);
  const cliches = findPhrases(clean, CLICHES);
  const pronouns = (clean.match(/\b(I|my|me|myself)\b/g) || []).length;
  const longLines = lines.filter((l) => wordCount(l) > 45).length;

  const dateRanges = (clean.match(/\b((jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d{2}\s*[-–—to]+\s*(((jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d{2}|present|current|now|ongoing)/gi) || []).length;

  const emailLocal = email ? email[0].split('@')[0] : '';
  const emailBad = emailLocal && (/\d{4,}/.test(emailLocal) || /(cool|sexy|hot|boy|girl|king|queen|lover|baby|ninja)/i.test(emailLocal));

  const topLines = lines.slice(0, 14).join(' ');
  const roleInTop = label && label.split(/[\/&,]| and /i).some((part) => {
    const p = part.trim();
    return p.length > 2 && new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(topLines);
  });

  const keywords = role === OTHER_ROLE ? [] : roleKeywords(role);
  const kw = keywords.length ? matchKeywords(clean, keywords) : { found: [], missing: [] };
  const kwCoverage = keywords.length ? kw.found.length / keywords.length : 0;

  const bi = bulletInsights(bullets);
  const wc = writingChecks(clean);
  const risks = formatRisks(text);
  const expText = [...sectionLines(lines, order, 'experience'), ...sectionLines(lines, order, 'projects'), ...bullets].join('\n');
  const timeline = timelineInsights(sectionLines(lines, order, 'experience').join('\n') || clean);
  const skillList = sectionLines(lines, order, 'skills').join(',').split(/[,|•·;\n]|\s{2,}/).map((x) => x.replace(/^[^:]{2,25}:/, '').trim()).filter((x) => x && x.split(/\s+/).length <= 3);
  const evidence = skillEvidence(skillList, expText);
  const fit = role === OTHER_ROLE ? null : roleFit(clean, role);

  const checks = [];

  // Contact & links
  checks.push(check('contact', 3, email ? (emailBad ? 0.6 : 1) : 0, email ? (emailBad ? 'Email looks unprofessional' : 'Email address found') : 'No email address found',
    email ? `Found ${email[0]}.` : 'Recruiters and ATS parsers look for an email near the top.',
    email ? 'Use a simple name-based email such as firstname.lastname@gmail.com.' : 'Add a professional email address at the top of your CV.'));
  checks.push(check('contact', 2, phone ? 1 : 0, phone ? 'Phone number found' : 'No phone number found', phone ? '' : 'A phone number makes it easy to reach you.', 'Add a phone number with the country code.'));
  checks.push(check('contact', 2, linkedin ? 1 : 0, linkedin ? 'LinkedIn profile linked' : 'No LinkedIn link', linkedin ? '' : 'Most recruiters check LinkedIn before calling.', 'Add your custom LinkedIn URL (linkedin.com/in/your-name).'));
  const portfolioOk = github || website;
  checks.push(check('contact', isTech ? 2 : 1, portfolioOk ? 1 : 0, portfolioOk ? 'Portfolio or code link present' : isTech ? 'No GitHub or portfolio link' : 'No portfolio or website link',
    portfolioOk ? '' : isTech ? 'For technical roles, hiring managers want to see real code.' : 'A link to your work strengthens any application.',
    isTech ? 'Add your GitHub profile and a live project or portfolio link.' : 'Add a portfolio, website or work-sample link if you have one.'));
  checks.push(check('contact', 2, sensitive.length ? 0.3 : 1, sensitive.length ? 'Personal details you can usually remove' : 'No unnecessary personal details', sensitive.length ? `Found: ${sensitive.join(', ')}.` : '',
    'Most international employers do not need these, and they can invite bias or identity-theft risk. Remove them unless the employer asks.'));

  // Structure
  const hasExp = 'experience' in sections || 'projects' in sections;
  checks.push(check('structure', 4, hasExp ? 1 : 0, hasExp ? 'Experience or projects section found' : 'No experience or projects section', '',
    'Add a clearly titled "Experience" or "Projects" section. Students: put your best 2–3 projects here.'));
  checks.push(check('structure', 3, 'education' in sections ? 1 : 0, 'education' in sections ? 'Education section found' : 'No education section', '', 'Add an "Education" section with degree, institution and dates.'));
  checks.push(check('structure', 3, 'skills' in sections ? 1 : 0, 'skills' in sections ? 'Skills section found' : 'No skills section', 'ATS tools often scan the skills section first.', 'Add a "Skills" section listing the tools and technologies relevant to the role.'));
  checks.push(check('structure', 2, 'summary' in sections ? 1 : level === 'student' ? 0.6 : 0.3, 'summary' in sections ? 'Summary found' : 'No summary at the top', '', 'Add a 2–3 line summary: your role, strongest skills and one measurable win.'));
  checks.push(check('structure', 2, Math.min(1, sectionCount / 4), `${sectionCount} clear section heading${sectionCount === 1 ? '' : 's'} detected`, '', 'Use standard headings (Experience, Education, Skills, Projects) so ATS can parse your CV.'));
  if (label) {
    checks.push(check('structure', 3, roleInTop ? 1 : 0.2, roleInTop ? 'Target role visible at the top' : 'Target role not visible at the top', roleInTop ? '' : `"${label}" does not appear in the first lines.`,
      `Add a title line such as "${label}" under your name so both ATS and recruiters see your target immediately.`));
  }
  checks.push(check('structure', 2, dateRanges >= 1 ? 1 : 0.2, dateRanges >= 1 ? 'Dates found on entries' : 'No date ranges found', '', 'Add start and end dates (e.g. "Jan 2024 – Present") to experience, projects and education.'));

  // Impact
  checks.push(check('impact', 3, scoreRange(bullets.length, { min: 0, idealMin: 6, idealMax: 40, max: 80 }), bullets.length >= 6 ? `${bullets.length} bullet points found` : 'Too few bullet points',
    `Detected ${bullets.length} achievement lines.`, 'Describe each role or project in 3–5 short bullet points instead of long paragraphs.'));
  checks.push(check('impact', 6, Math.min(1, metricRatio / rules.metrics), `${Math.round(metricRatio * 100)}% of bullets include a number`,
    `${metricBullets} of ${bullets.length} bullets show a measurable result.`, 'Add numbers: users, percentages, time saved, revenue, team size or scale. "Cut load time by 40%" beats "improved performance".'));
  checks.push(check('impact', 5, Math.min(1, verbRatio / 0.6), `${Math.round(verbRatio * 100)}% of bullets start with an action verb`,
    '', 'Start each bullet with a strong verb such as Built, Led, Reduced, Launched or Automated.'));
  checks.push(check('impact', 2, bullets.length ? scoreRange(avgBulletWords, { min: 3, idealMin: 10, idealMax: 28, max: 50 }) : 0, `Average bullet length: ${Math.round(avgBulletWords)} words`, '',
    avgBulletWords > 28 ? 'Shorten bullets to one or two lines (about 10–25 words).' : 'Expand bullets slightly: what you did, how, and the result.'));

  // Writing
  checks.push(check('writing', 4, weak.length + cliches.length === 0 ? 1 : weak.length + cliches.length <= 2 ? 0.55 : 0.2,
    weak.length + cliches.length ? 'Weak phrases or clichés found' : 'No weak phrases or clichés',
    [...weak, ...cliches].length ? `Found: ${[...new Set([...weak, ...cliches])].slice(0, 6).join(', ')}.` : '',
    'Replace "responsible for" and buzzwords with what you actually achieved. Show skills through results, not adjectives.'));
  checks.push(check('writing', 3, pronouns === 0 ? 1 : pronouns <= 2 ? 0.7 : 0.3, pronouns ? `${pronouns} first-person pronoun${pronouns === 1 ? '' : 's'} used` : 'No first-person pronouns', '',
    'Remove "I", "my" and "me". CV bullets read best as implied first person ("Built…" not "I built…").'));
  checks.push(check('writing', 3, longLines === 0 ? 1 : longLines <= 2 ? 0.6 : 0.2, longLines ? `${longLines} very long paragraph${longLines === 1 ? '' : 's'}` : 'No overly long paragraphs', '',
    'Break long blocks of text into short bullets. Recruiters skim a CV in seconds.'));

  if (bi.scored.length >= 3) {
    checks.push(check('impact', 4, bi.avgScore, `Bullet quality: ${Math.round(bi.avgScore * 100)}/100`, `${bi.weak.length ? `${bi.weak.length} weakest bullets are listed below with fixes.` : ''}`, 'Rewrite the weakest bullets shown below: verb first, one tool, one number.'));
  }
  if (bi.repeated.length) checks.push(check('writing', 2, 0.4, `Repeated opening verb: "${bi.repeated[0].verb}" x${bi.repeated[0].count}`, '', 'Vary your verbs (Built, Designed, Automated, Reduced, Led) so bullets do not sound copy-pasted.'));
  if (bi.tenseMix) checks.push(check('writing', 2, 0.4, 'Mixed verb tenses', '', 'Use past tense for finished roles and projects, present tense only for your current role.'));
  if (bi.passive >= 2) checks.push(check('writing', 2, 0.4, `${bi.passive} passive-voice bullets`, '', 'Say what you did: "Built X" instead of "X was built by me".'));
  checks.push(check('writing', 3, wc.typos.length ? Math.max(0, 1 - wc.typos.length * 0.3) : 1, wc.typos.length ? 'Possible spelling mistakes' : 'No common spelling mistakes', wc.typos.map((t) => `${t.found} → ${t.correct}`).join(', '), 'Fix the spellings listed. Typos are a top reason CVs get rejected.'));
  checks.push(check('writing', 2, wc.caps.length ? Math.max(0.2, 1 - wc.caps.length * 0.2) : 1, wc.caps.length ? 'Tool names written incorrectly' : 'Tool names capitalized correctly', wc.caps.map((t) => `${t.found} → ${t.correct}`).join(', '), 'Use official spellings of tools; it signals attention to detail.'));
  if (evidence.unproven.length >= 2 && skillList.length >= 4) {
    checks.push(check('impact', 3, Math.max(0.2, 1 - evidence.unproven.length / skillList.length), `${evidence.unproven.length} listed skills never appear in your experience`, evidence.unproven.slice(0, 8).join(', '), 'Show each key skill inside a project or job bullet, or remove skills you cannot back up.'));
  }
  if (timeline.gaps.length) checks.push(check('structure', 2, 0.4, `Possible gap of ${timeline.gaps[0].months} months in your timeline`, '', 'Briefly explain gaps (study, freelancing, projects) so recruiters do not guess.'));
  if (risks.length) checks.push(check('format', 3, Math.max(0.2, 1 - risks.length * 0.3), 'ATS formatting risks', risks.join('. ') + '.', 'Use one column, one bullet style, one date format and plain text.'));

  // Keywords
  if (keywords.length) {
    checks.push(check('keywords', 8, Math.min(1, kwCoverage / 0.55), `${kw.found.length} of ${keywords.length} ${label} keywords found`,
      kw.missing.length ? `Missing: ${kw.missing.slice(0, 8).join(', ')}.` : '',
      `Add the missing skills you genuinely have, in your Skills section and inside your bullets. Priority: ${kw.missing.slice(0, 5).join(', ')}.`));
  }

  // Format
  checks.push(check('format', 5, scoreRange(words, rules.words), `${words} words (${Math.max(1, Math.round(words / 500))} page${words > 750 ? 's' : ''} approx.)`, '',
    words < rules.words.idealMin ? 'Your CV is thin. Add projects, achievements, tools used and measurable results.' : 'Your CV is long. Trim older or irrelevant items; aim for one page (two for senior roles).'));
  checks.push(check('format', 2, !email ? 0.5 : emailBad ? 0.4 : 1, 'Professional contact format', '', 'Keep contact details simple, on one line near the top.'));

  const categories = [
    { key: 'keywords', label: 'Role keywords', weight: 0.3 },
    { key: 'impact', label: 'Impact & results', weight: 0.25 },
    { key: 'structure', label: 'Structure', weight: 0.15 },
    { key: 'contact', label: 'Contact & links', weight: 0.1 },
    { key: 'writing', label: 'Writing quality', weight: 0.1 },
    { key: 'format', label: 'Length & format', weight: 0.1 },
  ];

  const report = buildReport(categories, checks);
  if (words < rules.words.idealMin * 0.6 && report.overall > 70) {
    report.overall = 70;
    report.grade = gradeFor(70);
  }
  return {
    ...report,
    role: label,
    level,
    stats: { words, bullets: bullets.length, metricBullets, sections: Object.keys(sections) },
    keywords: { found: kw.found, missing: kw.missing, total: keywords.length },
    noKeywordList: !keywords.length,
    insights: {
      weakBullets: bi.weak,
      strongBullets: bi.strong,
      roleFit: fit,
      timeline: timeline.count ? timeline : null,
      unproven: evidence.unproven.slice(0, 10),
      spelling: [...wc.typos, ...wc.caps],
      risks,
    },
  };
}

export function cvReportText(report) {
  const lines = [`CV review for ${report.role} — score ${report.overall}/100 (${report.grade.label})`, ''];
  lines.push('Top fixes:');
  report.topFixes.forEach((f, i) => lines.push(`${i + 1}. ${f.title}${f.fix ? ` — ${f.fix}` : ''}`));
  if (report.keywords.missing.length) lines.push('', `Missing keywords: ${report.keywords.missing.slice(0, 12).join(', ')}`);
  return lines.join('\n');
}

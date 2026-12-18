import { OTHER_ROLE, ROLES, roleKeywords, roleLabel } from '../../data/roles';
import { bulletInsights, roleFit, skillEvidence, timelineInsights, writingChecks } from './smart';
import { CLICHES, buildReport, check, findPhrases, hasMetric, matchKeywords, scoreRange, startsWithActionVerb, wordCount } from './common';

export const MANUAL_CHECKS = [
  'Use a clear, friendly, well-lit profile photo (face fills about 60% of the frame).',
  'Add a custom banner image that shows your field, brand or a short tagline.',
  'Turn on "Open to work" for recruiters only, so only recruiters see it.',
  'Keep your photo, headline and location consistent with your CV.',
];

const PDF_MANUAL = [
  'Add 15 to 30 skills (LinkedIn’s PDF only shows your top 3) and pin the 3 most relevant ones.',
  'Pin your best project, post or portfolio link in the Featured section.',
  'Ask 2 or 3 managers, teachers or clients for a short recommendation.',
  'Post or comment once or twice a week so your profile stays active.',
  'Grow your network toward 500+ connections in your field.',
];

export function profileLevel(score) {
  if (score >= 80) return { label: 'All-Star', sub: 'Strong, recruiter-ready profile', tone: 'ok' };
  if (score >= 60) return { label: 'Advanced', sub: 'Good base, a few gaps to close', tone: 'ok' };
  if (score >= 40) return { label: 'Intermediate', sub: 'Visible, but missing key sections', tone: 'warn' };
  return { label: 'Beginner', sub: 'Needs the basics before recruiters can find you', tone: 'err' };
}

function suggestHeadlines(role, label, skills, found) {
  const info = ROLES[role];
  const pool = [...skills, ...found, ...roleKeywords(role).map((k) => k.label)];
  const picked = [];
  for (const s of pool) {
    if (!picked.some((p) => p.toLowerCase() === s.toLowerCase())) picked.push(s);
    if (picked.length === 3) break;
  }
  const [a, b, c] = picked;
  const value = info?.value || 'work that moves the business forward';
  const title = label || 'Your target role';
  return [
    `${title} | ${[a, b, c].filter(Boolean).join(' · ')} | Building ${value}`,
    `${title} focused on ${value} | ${[a, b].filter(Boolean).join(' · ')}`,
    `${title} • ${[a, b, c].filter(Boolean).join(' • ')} • Open to opportunities`,
  ].map((h) => (h.length > 220 ? `${h.slice(0, 217)}...` : h));
}

export function analyzeLinkedIn({ role, customRole, profile, urlInfo, autoDetected, fromPdf = false }) {
  const label = roleLabel(role, customRole);
  const head = profile.headline;
  const about = profile.about;
  const skills = profile.skills;
  const keywords = role === OTHER_ROLE ? [] : roleKeywords(role);

  const all = `${head}\n${about}\n${profile.experienceText}\n${skills.join(', ')}`;
  const kwAll = keywords.length ? matchKeywords(all, keywords) : { found: [], missing: [] };
  const kwHead = keywords.length ? matchKeywords(head, keywords) : { found: [] };
  const kwAbout = keywords.length ? matchKeywords(about, keywords) : { found: [] };
  const kwSkills = keywords.length ? matchKeywords(`${skills.join(', ')}\n${profile.experienceText}`, keywords) : { found: [] };

  const roleWords = label.split(/[\/&,]| and /i).map((s) => s.trim()).filter((s) => s.length > 2);
  const roleInHead = roleWords.some((w) => head.toLowerCase().includes(w.toLowerCase()));

  const bi = bulletInsights(profile.expBullets);
  const wc = writingChecks(`${head}\n${about}\n${profile.experienceText}`);
  const timeline = timelineInsights(profile.experienceText);
  const evidence = skillEvidence(skills, `${about}\n${profile.experienceText}`);
  const fit = role === OTHER_ROLE ? null : roleFit(all, role);

  const checks = [];

  const hl = head.length;
  checks.push(check('headline', 3, !hl ? 0 : hl > 220 ? 0.2 : scoreRange(hl, { min: 20, idealMin: 70, idealMax: 220, max: 221 }),
    hl ? `Headline is ${hl} characters` : 'Headline not found',
    hl ? `"${head.length > 110 ? `${head.slice(0, 107)}...` : head}"` : 'We could not read a headline in the text you pasted.',
    'Use 70 to 220 characters. Fill the space with your role, skills and the value you deliver.'));
  checks.push(check('headline', 4, !hl ? 0 : roleInHead ? 1 : kwHead.found.length >= 2 ? 0.7 : 0.1,
    roleInHead ? 'Headline contains your target role' : 'Headline does not name your target role',
    label ? `Target: ${label}.` : '', `Include "${label || 'your target role'}" near the start. Recruiters search by job title.`));
  checks.push(check('headline', 3, !hl ? 0 : Math.min(1, kwHead.found.length / 2),
    `${kwHead.found.length} role keyword${kwHead.found.length === 1 ? '' : 's'} in headline`,
    kwHead.found.length ? `Found: ${kwHead.found.join(', ')}.` : '',
    `Add 2 or 3 of your strongest skills, for example: ${keywords.slice(0, 3).map((k) => k.label).join(', ') || 'your top tools'}.`));
  const separators = (head.match(/[|•·–—]/g) || []).length;
  checks.push(check('headline', 1, !hl ? 0 : separators >= 1 ? 1 : 0.4, separators ? 'Headline is structured with separators' : 'Headline is one flat line', '',
    'Use separators such as | or • to split role, skills and value.'));
  const generic = /^(student|fresher|unemployed|jobseeker|job seeker|looking for|seeking|aspiring)\b/i.test(head) || (/^[\w\s]+ at [\w\s]+$/i.test(head) && head.length < 50);
  checks.push(check('headline', 3, !hl ? 0 : generic ? 0.25 : 1, generic ? 'Headline reads as a generic default' : 'Headline is specific', '',
    'Replace "Student at …" or "Looking for opportunities" with your target role and skills.'));

  const al = about.length;
  checks.push(check('about', 4, al === 0 ? 0 : al > 2600 ? 0.3 : scoreRange(al, { min: 100, idealMin: 600, idealMax: 2200, max: 2601 }),
    al ? `About is ${al} characters` : 'About section not found',
    al ? 'Ideal: 600 to 2,200 characters. LinkedIn limit is 2,600.' : 'Your About section is empty or was not included in the text you pasted.',
    al < 600 ? 'Write 3 or 4 short paragraphs: who you help, proof of results, skills, how to contact you.' : 'Trim to the strongest points and stay under 2,600 characters.'));
  const hook = about.slice(0, 210);
  const hookOk = !!hook && (matchKeywords(hook, keywords).found.length > 0 || hasMetric(hook) || roleWords.some((w) => hook.toLowerCase().includes(w.toLowerCase())));
  checks.push(check('about', 3, !al ? 0 : hookOk ? 1 : 0.3, hookOk ? 'Strong opening hook' : 'Weak opening lines',
    'Only the first ~210 characters show before "see more".', 'Open with your role, your focus and one concrete result. Do not start with "I am a passionate…".'));
  checks.push(check('about', 5, !al ? 0 : Math.min(1, kwAbout.found.length / Math.max(4, keywords.length * 0.25)), `${kwAbout.found.length} role keywords in About`,
    kwAbout.found.length ? `Found: ${kwAbout.found.slice(0, 8).join(', ')}.` : '', 'Work your target skills into the text naturally. LinkedIn search reads this section.'));
  checks.push(check('about', 3, !al ? 0 : hasMetric(about) ? 1 : 0.2, hasMetric(about) ? 'Includes numbers or results' : 'No numbers or measurable results', '',
    'Add 2 or 3 measurable wins: users, percentages, projects shipped, team size, revenue.'));
  const cta = /(contact|reach out|email me|message me|let'?s connect|open to|get in touch|dm me|available for)/i.test(about);
  checks.push(check('about', 2, !al ? 0 : cta ? 1 : 0.2, cta ? 'Has a call to action' : 'No call to action', '', 'End with how to reach you: "Open to AI engineering roles. Message me or email name@example.com."'));
  const buzz = findPhrases(about, CLICHES);
  checks.push(check('about', 3, !al ? 0 : buzz.length === 0 ? 1 : buzz.length <= 2 ? 0.55 : 0.2, buzz.length ? 'Buzzwords found' : 'No buzzwords', buzz.length ? `Found: ${buzz.join(', ')}.` : '',
    'Swap buzzwords for proof. Show "motivated" through what you built or delivered.'));
  const paragraphs = about.split(/\n/).filter((p) => p.trim()).length;
  checks.push(check('about', 2, !al ? 0 : paragraphs >= 3 ? 1 : paragraphs === 2 ? 0.6 : 0.3, `${paragraphs} paragraph${paragraphs === 1 ? '' : 's'}`, '',
    'Break your About into short paragraphs so it is easy to skim on mobile.'));

  const expWords = wordCount(profile.experienceText);
  const bullets = profile.expBullets;
  const metricRatio = bullets.length ? bullets.filter(hasMetric).length / bullets.length : 0;
  const verbRatio = bullets.length ? bullets.filter(startsWithActionVerb).length / bullets.length : 0;
  checks.push(check('experience', 3, expWords === 0 ? 0 : scoreRange(expWords, { min: 15, idealMin: 80, idealMax: 900, max: 2000 }),
    expWords ? `${expWords} words in Experience (${profile.roleCount} dated role${profile.roleCount === 1 ? '' : 's'})` : 'Experience not found',
    expWords ? '' : 'No experience or projects section was found.', 'Add every relevant role, internship or project. Students: list 2 or 3 projects like jobs, with results.'));
  checks.push(check('experience', 4, !bullets.length ? 0 : Math.min(1, metricRatio / 0.3), bullets.length ? `${Math.round(metricRatio * 100)}% of lines include a number` : 'No achievement lines found', '',
    'Quantify your impact: percentages, users, time saved, revenue or scale.'));
  checks.push(check('experience', 3, !bullets.length ? 0 : Math.min(1, verbRatio / 0.6), bullets.length ? `${Math.round(verbRatio * 100)}% start with an action verb` : 'No action verbs found', '',
    'Begin lines with verbs such as Built, Led, Reduced or Launched.'));

  if (bi.scored.length >= 3) checks.push(check('experience', 3, bi.avgScore, `Experience line quality: ${Math.round(bi.avgScore * 100)}/100`, bi.weak.length ? 'Weakest lines are listed below with fixes.' : '', 'Rewrite the weakest lines: verb first, one tool, one number.'));
  if (bi.passive >= 2) checks.push(check('experience', 1, 0.4, `${bi.passive} passive-voice lines`, '', 'Say what you did: "Built X" instead of "X was built".'));
  if (bi.tenseMix) checks.push(check('experience', 1, 0.4, 'Mixed verb tenses in Experience', '', 'Past tense for finished roles, present tense only for your current one.'));
  checks.push(check('about', 2, wc.typos.length ? Math.max(0, 1 - wc.typos.length * 0.3) : 1, wc.typos.length ? 'Possible spelling mistakes' : 'No common spelling mistakes', wc.typos.map((t) => `${t.found} → ${t.correct}`).join(', '), 'Fix the spellings listed. Recruiters notice typos.'));
  if (wc.caps.length) checks.push(check('about', 1, Math.max(0.2, 1 - wc.caps.length * 0.2), 'Tool names written incorrectly', wc.caps.map((t) => `${t.found} → ${t.correct}`).join(', '), 'Use official spellings of tools.'));
  if (evidence.unproven.length >= 3 && skills.length >= 5) checks.push(check('skills', 3, Math.max(0.2, 1 - evidence.unproven.length / skills.length), `${evidence.unproven.length} listed skills are not shown in About or Experience`, evidence.unproven.slice(0, 8).join(', '), 'Mention your key skills inside role descriptions so endorsements have proof.'));
  if (timeline.gaps.length) checks.push(check('experience', 1, 0.4, `Possible gap of ${timeline.gaps[0].months} months in your timeline`, '', 'Add what you did in the gap (study, freelance, projects).'));
  if (!fromPdf) checks.push(check('skills', 4, Math.min(1, profile.skillsTotal / 15), `${profile.skillsTotal} skill${profile.skillsTotal === 1 ? '' : 's'} found`,
    'Aim for 15 to 30 relevant skills (max 50).', 'Add more skills that match your target role. Recruiters filter by skills.'));
  if (keywords.length) {
    checks.push(check('skills', 6, Math.min(1, kwSkills.found.length / Math.max(5, keywords.length * 0.4)),
      `${kwSkills.found.length} of ${keywords.length} role keywords in skills and experience`, '', `Add the ones you truly have: ${kwAll.missing.slice(0, 6).join(', ')}.`));
    const topThree = skills.slice(0, 3).filter((s) => matchKeywords(s, keywords).found.length).length;
    checks.push(check('skills', 3, skills.length ? topThree / 3 : 0, `${topThree} of your top 3 skills match the role`, 'LinkedIn shows your top 3 skills first.',
      'Pin the 3 most role-relevant skills at the top of your Skills list.'));
  }

  const has = profile.has;
  const slug = urlInfo?.slug || '';
if (urlInfo) {
    checks.push(check('profile', 3, urlInfo?.custom ? 1 : 0, urlInfo?.custom ? 'Custom profile URL' : 'Default profile URL with random characters', slug ? `linkedin.com/in/${slug}` : '',
      'Edit your public profile URL to something like linkedin.com/in/your-name.'));
  }
  checks.push(check('profile', 1, profile.location ? 1 : 0, profile.location ? 'Location is set' : 'Location not found', profile.location || '', 'Add your city and country so local recruiters can find you.'));
  if (profile.connections !== null) {
    checks.push(check('profile', 2, Math.min(1, profile.connections / 500), `${profile.connections}${profile.connections >= 500 ? '+' : ''} connections`, '',
      'Grow to 500+ by connecting with classmates, colleagues, recruiters and people in your field.'));
  }
  checks.push(check('profile', 2, has.education ? 1 : 0, has.education ? 'Education section found' : 'Education section not found', '', 'Add your degree, institution and dates.'));
  if (!fromPdf) checks.push(check('profile', 2, has.featured ? 1 : 0, has.featured ? 'Featured section found' : 'Featured section not found', '', 'Pin your best project, post, article or portfolio link under Featured.'));
  if (!fromPdf) checks.push(check('profile', 2, has.recommendations ? 1 : 0, has.recommendations ? 'Recommendations found' : 'No recommendations found', '', 'Ask 2 or 3 managers, teachers or clients to write a short recommendation.'));
  const extras = [has.certifications, has.projects, has.volunteering].filter(Boolean).length;
  checks.push(check('profile', 1, Math.min(1, extras / 2), `${extras} extra section${extras === 1 ? '' : 's'} (certifications, projects, volunteering)`, '',
    'Add certifications, projects or volunteering to show proof of skills.'));
  if (fromPdf) {
    // activity is not part of the PDF export
  } else if (has.activity) {
    checks.push(check('profile', 1, profile.activityRecent === false ? 0.3 : 1, profile.activityRecent === false ? 'No recent activity' : 'Activity section present', '',
      'Post or comment once or twice a week. Active profiles get more views.'));
  } else {
    checks.push(check('profile', 1, 0, 'No visible activity', '', 'Share or comment on a post about your field. Active profiles get more views.'));
  }

  const categories = [
    { key: 'headline', label: 'Headline', weight: 0.25 },
    { key: 'about', label: 'About section', weight: 0.25 },
    { key: 'experience', label: 'Experience', weight: 0.2 },
    { key: 'skills', label: 'Skills', weight: 0.15 },
    { key: 'profile', label: 'Profile completeness', weight: 0.15 },
  ];

  const report = buildReport(categories, checks);
  const weights = Object.fromEntries(report.categories.map((c) => [c.key, c.weight]));
  const impact = (k) => (1 - k.score) * k.weight * (weights[k.cat] || 0);
  const gaps = checks.filter((k) => k.status !== 'pass').sort((a, b) => impact(b) - impact(a));
  const strengths = checks.filter((k) => k.status === 'pass').sort((a, b) => b.weight - a.weight);

  return {
    ...report,
    topFixes: gaps.slice(0, 10),
    strengths: strengths.slice(0, 8),
    level: profileLevel(report.overall),
    role: label,
    autoDetected: !!autoDetected,
    keywords: { found: kwAll.found, missing: kwAll.missing, total: keywords.length },
    noKeywordList: !keywords.length,
    headlines: suggestHeadlines(role, label, skills, kwAll.found),
    manual: fromPdf ? [...PDF_MANUAL, ...MANUAL_CHECKS] : MANUAL_CHECKS,
    insights: {
      weakBullets: bi.weak,
      strongBullets: bi.strong,
      roleFit: fit,
      timeline: timeline.count ? timeline : null,
      unproven: evidence.unproven.slice(0, 10),
      spelling: [...wc.typos, ...wc.caps],
      risks: [],
    },
    read: {
      headline: head,
      aboutChars: al,
      skills: profile.skillsTotal,
      roles: profile.roleCount,
      sections: profile.foundSections,
      url: urlInfo?.url || '',
    },
  };
}

export function linkedInReportText(report) {
  const lines = [`LinkedIn review for ${report.role}: ${report.overall}/100, level ${report.level.label}`, ''];
  lines.push('Fix first:');
  report.topFixes.slice(0, 6).forEach((f, i) => lines.push(`${i + 1}. ${f.title}${f.fix ? `: ${f.fix}` : ''}`));
  if (report.headlines?.[0]) lines.push('', `Headline idea: ${report.headlines[0]}`);
  return lines.join('\n');
}

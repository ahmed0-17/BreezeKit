import { ROLES, roleKeywords } from '../../data/roles';
import { isBulletLine, matchKeywords, normalizeText, stripBullet, toLines, wordCount } from './common';

const HEADINGS = {
  about: /^(about|summary)$/i,
  contact: /^contact$/i,
  experience: /^experience$/i,
  education: /^education$/i,
  skills: /^(top )?skills$/i,
  featured: /^featured$/i,
  activity: /^(activity|posts)$/i,
  recommendations: /^recommendations$/i,
  projects: /^projects$/i,
  certifications: /^licenses (&|and) certifications$|^certifications$/i,
  volunteering: /^volunteer(ing| experience)$/i,
  courses: /^courses$/i,
  honors: /^honou?rs (&|and) awards$/i,
  languages: /^languages$/i,
  interests: /^interests$/i,
  publications: /^publications$/i,
  stop: /^(people also viewed|more profiles for you|people you may know|explore premium profiles|you might like|promoted|analytics|resources|profile language|public profile (&|and) url)$/i,
};

const JUNK = /^(skip to|home|my network|jobs|messaging|notifications|me|for business|try premium|linkedin|search|connect|follow|message|more|resources|open to|add profile section|enhance profile|save to pdf|pronouns|contact info|show all|see all|edit|\d+ notifications?|he\/him|she\/her|they\/them|1st|2nd|3rd|\d+(st|nd|rd|th)|·|•|verified|premium)\b/i;

export function parseLinkedInUrl(raw) {
  const text = String(raw || '').trim();
  const m = text.match(/(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/in\/([^/?#\s]+)/i);
  if (!m) return null;
  let slug = m[1];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    slug = m[1];
  }
  slug = slug.replace(/\/+$/, '');
  const randomSuffix = /-[a-z0-9]{8,}$/i.test(slug) && /\d/.test(slug.split('-').pop());
  const digitHeavy = (slug.match(/\d/g) || []).length >= 5;
  return { slug, custom: !randomSuffix && !digitHeavy, url: `https://www.linkedin.com/in/${slug}` };
}

function pickHeadline(lines) {
  const contactIdx = lines.findIndex((l) => /contact info/i.test(l));
  const windowLines = contactIdx > 0 ? lines.slice(Math.max(0, contactIdx - 8), contactIdx) : lines.slice(0, 16);
  const candidates = windowLines.filter((l) => l.length >= 4 && l.length <= 260 && !JUNK.test(l) && !/^\d[\d,.+kKmM\s]*$/.test(l) && !/connections?|followers?/i.test(l));
  if (!candidates.length) return '';

  let best = '';
  let bestScore = -Infinity;
  candidates.forEach((l, i) => {
    const words = l.split(/\s+/).length;
    let s = Math.min(l.length, 220) / 4;
    if (/[|•·–—]| at | @ /.test(l)) s += 25;
    if (i === 0 && words <= 4 && l.length < 32 && !/[|•·–—]/.test(l)) s -= 100;
    if ((l.match(/,/g) || []).length >= 2 && !/[|•]/.test(l)) s -= 40;
    if (s > bestScore) {
      bestScore = s;
      best = l;
    }
  });
  return best.trim();
}

function pickSkills(sections, experienceLines) {
  const list = [];
  const add = (s) => {
    const t = s.trim().replace(/\s+/g, ' ');
    if (t.length < 2 || t.length > 45) return;
    if (!list.some((x) => x.toLowerCase() === t.toLowerCase())) list.push(t);
  };
  (sections.skills || []).forEach((l) => {
    if (/linkedin\.com|^www\.|@/i.test(l)) return;
    if (/endorse|show all|passed linkedin|^\d|\bat\b.*\d{4}|experience at|assessment|^·|^\+\d+/i.test(l)) return;
    if (l.split(/\s+/).length > 5) return;
    add(l.replace(/^[•·\-–*]\s*/, ''));
  });
  experienceLines.forEach((l) => {
    const m = l.match(/^skills:\s*(.+)$/i);
    if (m) m[1].split(/[·•|,]/).forEach(add);
  });
  return list;
}

export function parseProfile(raw) {
  const text = normalizeText(raw);
  const lines = toLines(text);
  const sections = { top: [] };
  let current = 'top';
  const pdfMode = !/contact info/i.test(text) && (lines.some((l) => /^contact$/i.test(l)) || lines.some((l) => /^page \d+ of \d+$/i.test(l)));
  const SIDEBAR = ['top', 'contact', 'skills', 'languages', 'certifications', 'honors', 'courses', 'publications'];
  let mainStarted = false;
  let pdfHeadWindow = [];
  for (const rawLine of lines) {
    const line = rawLine;
    if (/^page \d+ of \d+$/i.test(line)) continue;
    if (pdfMode && !mainStarted && line.length <= 40 && /^(about|summary|experience|education)$/i.test(line.replace(/[:：]$/, ''))) {
      mainStarted = true;
      const prev = sections[current] || [];
      pdfHeadWindow = prev.slice(-4);
      if (SIDEBAR.includes(current)) {
        let cut = prev.length;
        const hi = pdfHeadWindow.length ? prev.length - pdfHeadWindow.length + pdfHeadWindow.indexOf(pickHeadline(pdfHeadWindow)) : -1;
        if (hi >= 0 && pickHeadline(pdfHeadWindow)) {
          cut = hi;
          if (cut > 0 && prev[cut - 1].split(/\s+/).length <= 4) cut -= 1;
          sections[current] = prev.slice(0, cut);
        }
      }
    }
    if (line.length <= 40) {
      const key = Object.keys(HEADINGS).find((k) => HEADINGS[k].test(line.replace(/[:：]$/, '')));
      if (key) {
        current = key === 'stop' ? 'stop' : key;
        if (!sections[current]) sections[current] = [];
        continue;
      }
    }
    if (!sections[current]) sections[current] = [];
    sections[current].push(line);
  }

  const top = sections.top || [];
  const headline = pdfMode ? pickHeadline(pdfHeadWindow) : pickHeadline(top);
  const liMatch = text.match(/linkedin\.com\/in\/[^\s)]+/i);
  const linkedinUrl = liMatch ? `https://www.${liMatch[0].replace(/^www\./i, '')}` : '';

  const aboutLines = (sections.about || []).filter((l) => !/^(see more|…see more|show more)$/i.test(l));
  const about = aboutLines.join('\n').trim();

  const experienceLines = sections.experience || [];
  const skills = pickSkills(sections, experienceLines);
  const showAll = text.match(/show all (\d+) skills/i);
  const skillsTotal = Math.max(skills.length, showAll ? Number(showAll[1]) : 0);

  const conn = text.match(/(\d[\d,]*)(\+)?\s+connections?/i);
  const connections = conn ? Number(conn[1].replace(/,/g, '')) : null;
  const contactLine = lines.find((l) => /contact info/i.test(l)) || '';
  let location = contactLine.split('·')[0].replace(/contact info/i, '').trim();
  if (pdfMode && headline) {
    const hi = pdfHeadWindow.indexOf(headline);
    const next = hi >= 0 ? pdfHeadWindow[hi + 1] : '';
    if (next && next.length < 70) location = next;
  }

  const activityBlock = (sections.activity || []).join(' ');
  const rel = activityBlock.match(/\b(\d+)\s?(h|d|w|mo|yr)\b/i);
  let activityRecent = null;
  if (rel) activityRecent = rel[2].toLowerCase() === 'h' || rel[2].toLowerCase() === 'd' || (rel[2].toLowerCase() === 'w' && Number(rel[1]) <= 6);

  const expBullets = experienceLines.map((l) => stripBullet(l)).filter((l) => wordCount(l) >= 6 && !/^skills:/i.test(l) && !/^\d+\s?(yr|mo)/i.test(l));
  const roleCount = (experienceLines.join('\n').match(/\b((jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d{2}\s*[-–—]\s*(((jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d{2}|present)/gi) || []).length;

  return {
    text,
    headline,
    linkedinUrl,
    pdfMode,
    about,
    experienceText: experienceLines.join('\n'),
    expBullets,
    roleCount,
    skills,
    skillsTotal,
    connections,
    location,
    has: {
      about: !!about,
      experience: experienceLines.length > 0,
      education: (sections.education || []).length > 0,
      skills: skillsTotal > 0,
      featured: (sections.featured || []).length > 0,
      recommendations: (sections.recommendations || []).join(' ').length > 30,
      activity: (sections.activity || []).length > 0,
      certifications: (sections.certifications || []).length > 0,
      projects: (sections.projects || []).length > 0,
      volunteering: (sections.volunteering || []).length > 0,
    },
    activityRecent,
    foundSections: Object.keys(sections).filter((k) => !['top', 'stop', 'contact'].includes(k) && sections[k].length),
  };
}

export function detectRole(profile) {
  const head = profile.headline;
  const all = `${profile.headline}\n${profile.about}\n${profile.experienceText}\n${profile.skills.join(', ')}`;
  let best = null;
  let bestScore = 0;
  for (const key of Object.keys(ROLES)) {
    const kws = roleKeywords(key);
    if (!kws.length) continue;
    const inAll = matchKeywords(all, kws).found.length;
    const inHead = head ? matchKeywords(head, kws).found.length : 0;
    const labelHit = ROLES[key].label.split(/[\/&,]| and /i).some((p) => p.trim().length > 3 && head.toLowerCase().includes(p.trim().toLowerCase())) ? 4 : 0;
    const score = inAll + inHead * 3 + labelHit;
    if (score > bestScore) {
      bestScore = score;
      best = key;
    }
  }
  return bestScore >= 3 ? best : null;
}

export { isBulletLine };

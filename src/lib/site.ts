import { caseStudies, journey, principles, skills, tools, profile } from '@/data/profile';

/** Every page (and its highlightable sections) - shared by search and the assistant. */
export interface SitePage {
  path: string;
  title: string;
  sections: string[];
}

export const SITE_PAGES: SitePage[] = [
  { path: '/', title: 'Home', sections: ['numbers', 'featured', 'operating-system', 'story-teaser'] },
  { path: '/work', title: 'Work: product case studies', sections: ['cases'] },
  ...caseStudies.map((c) => ({
    path: `/work/${c.slug}`,
    title: `Case study: ${c.title}`,
    sections: ['metrics', 'problem', 'discovery', 'decisions', 'outcomes'],
  })),
  { path: '/how-i-work', title: 'How I work: product playbook', sections: ['principles', 'playbook', 'toolkit'] },
  { path: '/journey', title: 'Journey: experience & education', sections: ['timeline', 'education'] },
  { path: '/story', title: 'Story: soldier to Ironman', sections: ['ironman', 'chapters'] },
  { path: '/contact', title: 'Contact', sections: ['form', 'direct'] },
];

export const ALL_SECTIONS = [...new Set(SITE_PAGES.flatMap((p) => p.sections))];

export interface SearchItem {
  id: string;
  title: string;
  hint: string;
  group: 'Pages' | 'Case studies' | 'Journey' | 'How I work' | 'Skills' | 'Actions';
  path?: string;
  href?: string;
  keywords: string;
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [
    { id: 'p-home', title: 'Home', hint: 'Start here', group: 'Pages', path: '/', keywords: 'home start overview' },
    { id: 'p-work', title: 'Work', hint: 'Product case studies', group: 'Pages', path: '/work', keywords: 'work projects case studies products portfolio' },
    { id: 'p-how', title: 'How I work', hint: 'Principles & playbook', group: 'Pages', path: '/how-i-work', keywords: 'process playbook principles framework discovery prd roadmap' },
    { id: 'p-journey', title: 'Journey', hint: 'Army → founder → PM', group: 'Pages', path: '/journey', keywords: 'experience career timeline education resume cv' },
    { id: 'p-story', title: 'Story', hint: 'Soldier to Ironman', group: 'Pages', path: '/story', keywords: 'story ironman triathlon army personal about life' },
    { id: 'p-contact', title: 'Contact', hint: 'Write to Robin', group: 'Pages', path: '/contact', keywords: 'contact email hire message reach' },
    { id: 'a-resume', title: 'Open resume (PDF)', hint: 'Robin_Bisht_CV.pdf', group: 'Actions', href: profile.resume, keywords: 'resume cv pdf download' },
    { id: 'a-email', title: 'Email Robin', hint: profile.email, group: 'Actions', href: `mailto:${profile.email}`, keywords: 'email mail write' },
    { id: 'a-linkedin', title: 'LinkedIn', hint: 'linkedin.com/in/robinbisht98', group: 'Actions', href: profile.linkedin, keywords: 'linkedin social profile' },
    { id: 'a-whatsapp', title: 'WhatsApp', hint: profile.phone, group: 'Actions', href: `https://wa.me/${profile.phoneRaw}`, keywords: 'whatsapp phone call chat' },
  ];
  caseStudies.forEach((c) =>
    items.push({
      id: `c-${c.slug}`,
      title: c.title,
      hint: `${c.org.split(' (')[0]} · ${c.metrics[0].value} ${c.metrics[0].label}`,
      group: 'Case studies',
      path: `/work/${c.slug}`,
      keywords: [c.org, c.role, c.oneLiner, c.problem, ...c.tags, ...c.metrics.map((m) => m.label), ...c.outcomes].join(' ').toLowerCase(),
    }),
  );
  journey.forEach((j, i) =>
    items.push({ id: `j-${i}`, title: `${j.title} · ${j.org}`, hint: j.period, group: 'Journey', path: j.slug ? `/work/${j.slug}` : '/journey', keywords: `${j.title} ${j.org} ${j.note}`.toLowerCase() }),
  );
  principles.forEach((p) =>
    items.push({ id: `pr-${p.n}`, title: p.title, hint: 'Principle', group: 'How I work', path: '/how-i-work', keywords: p.body.toLowerCase() }),
  );
  [...skills, ...tools].forEach((s) =>
    items.push({ id: `s-${s}`, title: s, hint: skills.includes(s) ? 'Skill' : 'Tool', group: 'Skills', path: '/how-i-work', keywords: s.toLowerCase() }),
  );
  return items;
}

export function searchItems(index: SearchItem[], q: string): SearchItem[] {
  const query = q.trim().toLowerCase();
  if (!query) return index.filter((i) => i.group === 'Pages' || i.group === 'Case studies' || i.id === 'a-resume');
  const words = query.split(/\s+/);
  return index
    .map((i) => {
      const hay = `${i.title.toLowerCase()} ${i.hint.toLowerCase()} ${i.keywords}`;
      if (!words.every((w) => hay.includes(w))) return null;
      const score = (i.title.toLowerCase().startsWith(query) ? 3 : 0) + (i.title.toLowerCase().includes(query) ? 2 : 0) + (i.group === 'Pages' ? 1 : 0);
      return { i, score };
    })
    .filter((x): x is { i: SearchItem; score: number } => !!x)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((x) => x.i);
}

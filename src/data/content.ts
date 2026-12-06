import type { Area, Fact, FooterColumn, LinkItem, ResearchStep, Stat, StepStatus } from '@/types';

export const SITE_URL = 'https://cahri.vercel.app';
const site = (path: string) => `${SITE_URL}/${path}`;

export const navLinks: LinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Our work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#partner' },
];

export const hero = {
  plain: ['African-led', 'research', 'for'],
  accent: ['stronger', 'health', 'systems.'],
  lede: 'CAHRI connects health research with the decisions that shape care. We generate useful evidence and support better policy and practice across Africa.',
};

export const intro = {
  title: 'Evidence that can inform action',
  body: 'Health research is most useful when it addresses the questions facing communities, practitioners and decision-makers. Our purpose is to strengthen that connection: asking relevant questions, producing credible evidence and making findings easier to understand and use.',
  stats: [
    { label: 'connected areas of work', value: 4 },
    { label: 'research review in progress', value: 1 },
    { label: 'our region of focus', value: 'Africa' },
  ] satisfies Stat[],
};

export const areas: Area[] = [
  { title: 'Research and evidence', slug: 'research-and-evidence', description: 'Generating and bringing together knowledge on priority health and health-system challenges.' },
  { title: 'Policy and practice', slug: 'policy-and-practice', description: 'Translating findings into practical options for health programmes, services and decision-making.' },
  { title: 'Research capacity', slug: 'research-capacity', description: 'Developing opportunities for researchers to build skills, exchange knowledge and learn through collaboration.' },
  { title: 'Innovation and translation', slug: 'innovation-and-translation', description: 'Exploring and evaluating new approaches to health-system problems, grounded in evidence and local needs.' },
];
export const areaHref = (a: Area) => site(`our-work#${a.slug}`);
export const ourWorkHref = site('our-work');

export const research = {
  title: 'Our research is taking shape',
  topic: 'Antimicrobial resistance',
  summary:
    'Our early work includes a review of evidence on interventions addressing antimicrobial resistance. The team has begun screening the literature, with a focus on evidence that can inform antimicrobial stewardship and practice.',
  facts: [
    { label: 'Focus', value: 'Interventions addressing antimicrobial resistance' },
    { label: 'Approach', value: 'Review of evidence from existing reviews' },
    { label: 'Status', value: 'Literature screening underway' },
    { label: 'Aim', value: 'Evidence that can inform stewardship and practice' },
  ] satisfies Fact[],
  steps: [
    { title: 'Protocol', summary: 'Questions and methods agreed.', status: 'complete' },
    { title: 'Search', summary: 'Databases searched for studies.', status: 'complete' },
    { title: 'Screening', summary: 'Reviewers check each study against our criteria.', status: 'active' },
    { title: 'Extraction', summary: 'Key results pulled from included studies.', status: 'upcoming' },
    { title: 'Report', summary: 'Findings shared with partners.', status: 'upcoming' },
  ] satisfies ResearchStep[],
};

export const statusLabel: Record<StepStatus, string> = {
  complete: 'Complete',
  active: 'Under way now',
  upcoming: 'Up next',
};

export const partner = {
  title: 'Build with us',
  body: 'We welcome conversations with researchers, health institutions, policymakers, community organisations and funders who share our interest in African-led research and stronger health systems.',
  audiences: ['Researchers', 'Health institutions', 'Policymakers', 'Community organisations', 'Funders'],
  contactHref: site('contact'),
};
export const audienceHref = (name: string) => site(`contact?topic=${name.toLowerCase().replace(/\s+/g, '-')}`);

export const footer = {
  blurb: 'CAHRI is an African-led health research organisation connecting evidence, research capacity and health-system decision-making.',
  location: 'Lagos, Nigeria',
  columns: [
    { title: 'Quick links', links: [
      { label: 'About', href: site('about') }, { label: 'Our work', href: site('our-work') },
      { label: 'Research', href: site('research') }, { label: 'Insights', href: site('insights') },
      { label: 'Contact', href: site('contact') }, { label: 'Privacy notice', href: site('privacy-notice') },
    ] },
    { title: 'Explore', links: [
      { label: 'Learning and opportunities', href: site('learning-and-opportunities') },
      { label: 'Research and projects', href: site('research-and-projects') },
      { label: 'Partner with us', href: site('partner') },
    ] },
    { title: 'Get in touch', links: [
      { label: 'Enquiry form', href: site('contact#enquiry-form') }, { label: 'Contact', href: site('contact') },
      { label: 'cahri.research@gmail.com', href: 'mailto:cahri.research@gmail.com' },
    ] },
  ] satisfies FooterColumn[],
  socials: ['LinkedIn', 'X', 'Facebook', 'Instagram'].map((label) => ({ label, href: '#' })) satisfies LinkItem[],
};

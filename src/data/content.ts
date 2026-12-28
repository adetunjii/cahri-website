import type { Area, Fact, FooterColumn, LinkItem, ResearchStep, StepStatus } from '@/types';

const site = (path: string) => '/' + path.replace(/([#?]|$)/, '/$1');

export const navLinks: LinkItem[] = [
  { label: 'About', href: site('about') },
  { label: 'Our work', href: site('our-work') },
  { label: 'Research', href: site('research') },
  { label: 'Projects', href: site('research-and-projects') },
  { label: 'Learning', href: site('learning-and-opportunities') },
  { label: 'Contact', href: site('contact') },
];

export const hero = {
  plain: ['African-led', 'research', 'for'],
  accent: ['stronger', 'health', 'systems.'],
  lede: 'The Centre for Advanced Health Research and Innovation (CAHRI) connects health research with the decisions that shape care. We generate useful evidence and support better policy and practice across Africa.',
};

export const intro = {
  title: 'Evidence that can inform action',
  body: 'Health research is most useful when it addresses the questions facing communities, practitioners and decision-makers. Our purpose is to strengthen that connection: asking relevant questions, producing credible evidence and making findings easier to understand and use.',
  pathways: [
    { label: 'Research priorities', href: site('research'), description: 'Primary healthcare and equity; infectious diseases, AMR and medicines security; women’s, children’s and adolescent health; long-term conditions and life-course health.' },
    { label: 'Research and projects', href: site('research-and-projects'), description: 'Explore ongoing and proposed studies in our research portfolio.' },
    { label: 'Learning and opportunities', href: site('learning-and-opportunities'), description: 'Explore research participation, mentorship and future training.' },
  ] satisfies (LinkItem & { description: string })[],
};

export const areas: Area[] = [
  { title: 'Research and evidence', slug: 'research-and-evidence', description: 'Generating and bringing together knowledge on priority health and health-system challenges.' },
  { title: 'Policy and practice', slug: 'policy-and-practice', description: 'Translating findings into practical options for health programmes, services and decision-making.' },
  { title: 'Research capacity', slug: 'research-capacity', description: 'Developing opportunities for researchers to build skills, exchange knowledge and learn through collaboration.' },
  { title: 'Innovation and translation', slug: 'innovation-and-translation', description: 'Exploring and evaluating new approaches to health-system problems, grounded in evidence and local needs.' },
];
export const areaHref = (a: Area) => site(`our-work#${a.slug}`);
export const ourWorkHref = site('our-work');

export const amrReviewStatus = 'Data extraction underway';

export const research = {
  title: 'Our research is taking shape',
  topic: 'Antimicrobial resistance in Africa: An umbrella review',
  summary:
    'Our umbrella review examines existing evidence on interventions addressing antimicrobial resistance in Africa. Literature screening is complete and the team is extracting information from eligible reviews to inform antimicrobial stewardship, policy and practice.',
  facts: [
    { label: 'Focus', value: 'Interventions addressing antimicrobial resistance' },
    { label: 'Approach', value: 'Review of evidence from existing reviews' },
    { label: 'Status', value: amrReviewStatus },
    { label: 'Aim', value: 'Evidence that can inform stewardship and practice' },
  ] satisfies Fact[],
  steps: [
    { title: 'Protocol', summary: 'Questions and methods agreed.', detail: 'The review question, eligible review designs and methods for searching, assessing and summarising the evidence were defined before screening.', status: 'complete' },
    { title: 'Search', summary: 'Databases searched for existing reviews.', detail: 'We searched multiple databases for existing reviews of interventions addressing antimicrobial resistance and brought the records together for screening.', status: 'complete' },
    { title: 'Screening', summary: 'Records screened against eligibility criteria.', detail: 'Titles, abstracts and potentially eligible full texts were assessed against the review eligibility criteria.', status: 'complete' },
    { title: 'Extraction', summary: 'Information is being extracted from eligible reviews.', detail: 'The team is recording the interventions, settings, outcomes and limitations of included reviews. Methodological quality assessment will support interpretation of the evidence.', status: 'active' },
    { title: 'Report', summary: 'Findings will be synthesised and shared.', detail: 'We plan to summarise the evidence, explain its limitations and identify research gaps and implications for policy and practice.', status: 'upcoming' },
  ] satisfies ResearchStep[],
};

export const additionalResearchProjects = [
  {
    id: 'nitamsi',
    title: 'Nigeria Tertiary Antimicrobial Stewardship Mapping Initiative (NiTAMSI)',
    status: 'Proposed national study',
    summary: 'A planned mixed-methods assessment of antimicrobial stewardship structures, activities, implementation maturity and priority gaps in tertiary healthcare institutions across Nigeria.',
  },
  {
    id: 'undergraduate-prescribing',
    title: 'Outpatient prescribing and antibiotic utilisation in Ibadan',
    status: 'Proposed undergraduate research',
    summary: 'A retrospective study of prescribing practices before, during and after COVID-19, using WHO prescribing indicators and the Access, Watch and Reserve (AWaRe) classification.',
  },
] as const;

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
  location: 'Nigeria',
  columns: [
    { title: 'CAHRI', links: [
      { label: 'About us', href: site('about') },
      { label: 'Leadership', href: site('leadership') },
      { label: 'Our work', href: site('our-work') },
      { label: 'Partner with us', href: site('partner') },
    ] },
    { title: 'Research and learning', links: [
      { label: 'Research priorities', href: site('research') },
      { label: 'Research and projects', href: site('research-and-projects') },
      { label: 'Learning and opportunities', href: site('learning-and-opportunities') },
      { label: 'Insights', href: site('insights') },
    ] },
    { title: 'Contact', links: [
      { label: 'Contact us', href: site('contact') },
      { label: 'cahri.research@gmail.com', href: 'mailto:cahri.research@gmail.com' },
    ] },
  ] satisfies FooterColumn[],
  socials: [] as LinkItem[],
};

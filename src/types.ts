export type Theme = 'light' | 'dark';

export interface LinkItem {
  label: string;
  href: string;
}

export interface Area {
  title: string;
  description: string;
  slug: string;
}

export interface Stat {
  label: string;
  value: number | string;
}

export interface Fact {
  label: string;
  value: string;
}

export type StepStatus = 'complete' | 'active' | 'upcoming';

export interface ResearchStep {
  title: string;
  summary: string;
  detail: string;
  status: StepStatus;
}

export interface FooterColumn {
  title: string;
  links: LinkItem[];
}

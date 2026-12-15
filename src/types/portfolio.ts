export type ProjectCategory = 'Web' | 'Infrastruktur' | 'AI/Automation';

export interface ProjectItem {
  id: string;
  name: string;
  flagship: boolean;
  categories: ProjectCategory[];
  summary: string;
  highlight: string;
  stack: string[];
  repoUrl: string;
  demoUrl: string | null;
  demoLabel?: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  detail: string;
  tags: string[];
}

export interface ProfileData {
  name: string;
  handle: string;
  username: string;
  location: string;
  availability: string;
  roleHeadline: string;
  heroSummary: string;
  aboutNarrative: string;
  metrics: Array<{ label: string; value: string }>;
  principles: Array<{ title: string; detail: string }>;
  capabilities: CapabilityGroup[];
  timeline: TimelineEntry[];
  contact: {
    github: string;
    linkedin: string;
    email: string;
    website: string;
    blog: string;
  };
}

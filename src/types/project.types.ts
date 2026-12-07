export type ProjectStatus = 'completed' | 'in-progress';

export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly iconClass: string;
  readonly download?: boolean;
}

export interface ProjectReflection {
  readonly context: string;
  readonly role: string;
  readonly hardSkills: readonly string[];
  readonly softSkills: readonly string[];
  readonly difficulty: string;
  readonly solution: string;
  readonly takeaway: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly shortTitle?: string;
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly summary: string;
  readonly badges: readonly string[];
  readonly filterTags: readonly string[];
  readonly images: readonly string[];
  readonly links: readonly ProjectLink[];
  readonly reflection: ProjectReflection;
}

export interface IndexedProject extends Project {
  readonly numberLabel: string;
}

export interface FilterCriteria {
  readonly tag: string;
  readonly searchQuery: string;
}
import { FilterCriteria, IndexedProject, Project } from '../types/project.types';

/**
 * SRP : Service métier pur chargé de l'indexation automatique et du filtrage.
 * Ne dépend d'aucune API DOM (facilement testable unitairement).
 */
export class ProjectFilterService {
  private readonly indexedProjects: readonly IndexedProject[];

  constructor(projects: readonly Project[]) {
    this.indexedProjects = projects.map((project, index) => ({
      ...project,
      numberLabel: String(index + 1).padStart(2, '0')
    }));
  }

  public getAll(): readonly IndexedProject[] {
    return this.indexedProjects;
  }

  public getFeatured(): readonly IndexedProject[] {
    return this.indexedProjects.filter((project) => project.featured);
  }

  public getById(id: string): IndexedProject | undefined {
    return this.indexedProjects.find((project) => project.id === id);
  }

  public filter(criteria: FilterCriteria): readonly IndexedProject[] {
    const normalizedTag = criteria.tag.trim().toLowerCase();
    const normalizedQuery = criteria.searchQuery.trim().toLowerCase();

    return this.indexedProjects.filter((project) => {
      const matchesTag =
        normalizedTag === 'all' ||
        project.filterTags.some((tag) => tag.toLowerCase().includes(normalizedTag));

      if (!matchesTag) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        project.title,
        project.summary,
        ...project.badges,
        ...project.filterTags
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }
}
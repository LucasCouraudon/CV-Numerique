import { PROJECTS_DATA } from './data/projects.data';
import { ProjectFilterService } from './services/ProjectFilterService';
import { FilterCriteria } from './types/project.types';
import { ProjectCardRenderer } from './ui/ProjectCardRenderer';
import { ProjectModalController } from './ui/ProjectModalController';

/**
 * COMPOSITION ROOT (DIP)
 * Assemble les dépendances et initialise uniquement les modules présents sur la page courante.
 */
class PortfolioApplication {
  private readonly filterService: ProjectFilterService;
  private readonly cardRenderer: ProjectCardRenderer;

  constructor() {
    this.filterService = new ProjectFilterService(PROJECTS_DATA);
    this.cardRenderer = new ProjectCardRenderer();
  }

  public init(): void {
    this.initFeaturedProjects();
    this.initProjectsExplorer();
  }

  private initFeaturedProjects(): void {
    const featuredContainer = document.getElementById('featuredProjectsContainer');
    if (!featuredContainer) return;

    featuredContainer.innerHTML = '';
    const featuredProjects = this.filterService.getFeatured();

    featuredProjects.forEach((project) => {
      featuredContainer.appendChild(this.cardRenderer.renderFeaturedCard(project));
    });
  }

  private initProjectsExplorer(): void {
    const projectsContainer = document.getElementById('projectsContainer');
    const searchInput = document.getElementById('projectSearch') as HTMLInputElement | null;
    const tagButtons = document.querySelectorAll<HTMLButtonElement>('.tag-btn');
    const emptyState = document.getElementById('noProjectsMessage');

    if (!projectsContainer) return;

    const modalController = new ProjectModalController('projectModal', 'modalTitle', 'modalBody');
    let currentCriteria: FilterCriteria = { tag: 'all', searchQuery: '' };

    const render = (): void => {
      const filtered = this.filterService.filter(currentCriteria);
      projectsContainer.innerHTML = '';

      if (emptyState) {
        emptyState.hidden = filtered.length > 0;
      }

      filtered.forEach((project) => {
        projectsContainer.appendChild(this.cardRenderer.renderDetailCard(project));
      });
    };

    // Délégation d'événement pour l'ouverture des modales
    projectsContainer.addEventListener('click', (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const button = target.closest<HTMLButtonElement>('[data-open-modal]');
      if (!button) return;

      const projectId = button.dataset.openModal;
      if (!projectId) return;

      const project = this.filterService.getById(projectId);
      if (project) {
        modalController.open(project);
      }
    });

    searchInput?.addEventListener('input', () => {
      currentCriteria = {
        ...currentCriteria,
        searchQuery: searchInput.value
      };
      render();
    });

    tagButtons.forEach((button) => {
      button.addEventListener('click', () => {
        tagButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        currentCriteria = {
          ...currentCriteria,
          tag: button.dataset.filter ?? 'all'
        };
        render();
      });
    });

    render();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PortfolioApplication().init();
});
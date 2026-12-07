import { IndexedProject } from '../types/project.types';

/**
 * SRP : Contrôle l'affichage et l'accessibilité de la modale terminal.
 */
export class ProjectModalController {
  private readonly modalElement: HTMLElement;
  private readonly titleElement: HTMLElement;
  private readonly bodyElement: HTMLElement;

  constructor(modalId: string, titleId: string, bodyId: string) {
    const modal = document.getElementById(modalId);
    const title = document.getElementById(titleId);
    const body = document.getElementById(bodyId);

    if (!modal || !title || !body) {
      throw new Error('Éléments DOM de la modale introuvables.');
    }

    this.modalElement = modal;
    this.titleElement = title;
    this.bodyElement = body;

    this.bindEvents();
  }

  public open(project: IndexedProject): void {
    const { reflection } = project;
    const statusLabel = project.status === 'in-progress' ? ' [EN COURS]' : '';

    this.titleElement.textContent = `details_projet_${project.numberLabel}.log${statusLabel}`;
    this.bodyElement.innerHTML = `
      <p><span class="invite-commande">&gt;</span> <strong>PROJET :</strong> ${this.escape(project.title)}</p>
      <p><span class="invite-commande">&gt;</span> <strong>CADRE :</strong> ${this.escape(reflection.context)}</p>
      <p><span class="invite-commande">&gt;</span> <strong>MON RÔLE :</strong> ${this.escape(reflection.role)}</p>
      <p><span class="invite-commande">&gt;</span> <strong>HARD SKILLS :</strong> ${this.escape(reflection.hardSkills.join(', '))}</p>
      <p><span class="invite-commande">&gt;</span> <strong>SOFT SKILLS :</strong> ${this.escape(reflection.softSkills.join(', '))}</p>
      <br>
      <p><span class="invite-commande">&gt;</span> <strong>ANALYSE RÉFLEXIVE :</strong></p>
      <ul class="liste-analyse-modale">
        <li><strong>Difficulté :</strong> ${this.escape(reflection.difficulty)}</li>
        <li><strong>Solution :</strong> ${this.escape(reflection.solution)}</li>
        <li><strong>Appris :</strong> ${this.escape(reflection.takeaway)}</li>
      </ul>
    `;

    this.modalElement.style.display = 'flex';
  }

  public close(): void {
    this.modalElement.style.display = 'none';
  }

  private bindEvents(): void {
    const closeBtn = this.modalElement.querySelector('[data-close-modal]');
    closeBtn?.addEventListener('click', () => this.close());

    window.addEventListener('click', (event: MouseEvent) => {
      if (event.target === this.modalElement) {
        this.close();
      }
    });

    window.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape' && this.modalElement.style.display === 'flex') {
        this.close();
      }
    });
  }

  private escape(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
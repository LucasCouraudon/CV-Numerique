import { IndexedProject } from '../types/project.types';

/**
 * SRP : Génère le balisage HTML sécurisé des cartes projets (Grille Projets + Récap Accueil).
 */
export class ProjectCardRenderer {
  public renderDetailCard(project: IndexedProject): HTMLElement {
    const article = document.createElement('article');
    article.className = `element-vitrine-detail${
      project.status === 'in-progress' ? ' projet-en-cours' : ''
    }`;
    article.dataset.projectId = project.id;

    const imagesHtml = project.images
      .map(
        (src) =>
          `<img src="${this.escapeHtml(src)}" alt="${this.escapeHtml(
            project.title
          )}" class="image-capture" loading="lazy">`
      )
      .join('');

    const statusBadge =
      project.status === 'in-progress'
        ? `<span class="badge-statut en-cours"><span class="pulse-dot"></span>EN COURS</span>`
        : '';

    const techBadges = project.badges
      .map((badge) => `<span class="badge">${this.escapeHtml(badge)}</span>`)
      .join('');

    const linksHtml = project.links
      .map((link) => {
        const downloadAttr = link.download ? ' download' : ' target="_blank" rel="noopener noreferrer"';
        return `<a href="${this.escapeHtml(link.url)}"${downloadAttr}><i class="${this.escapeHtml(
          link.iconClass
        )}"></i> ${this.escapeHtml(link.label)}</a>`;
      })
      .join('');

    article.innerHTML = `
      <div class="galerie-sacadee">
        ${imagesHtml}
      </div>
      <div class="corps-projet-detail">
        <div class="entete-projet">
          <span class="numero-projet">${this.escapeHtml(project.numberLabel)}</span>
          <h3>${this.escapeHtml(project.title)}</h3>
          ${statusBadge}
        </div>
        <div class="badges-projet">
          ${techBadges}
        </div>
        <p>${this.escapeHtml(project.summary)}</p>
        <div class="liens-projet-boutons">
          ${linksHtml}
          <button type="button" class="btn-details-modal" data-open-modal="${this.escapeHtml(
            project.id
          )}">
            <i class="fas fa-plus-circle"></i> DÉTAILS
          </button>
        </div>
      </div>
    `;

    return article;
  }

  public renderFeaturedCard(project: IndexedProject): HTMLElement {
    const card = document.createElement('div');
    card.className = `element-vitrine${
      project.status === 'in-progress' ? ' vitrine-en-cours' : ''
    }`;

    const imagesHtml = project.images
      .map(
        (src) =>
          `<img src="${this.escapeHtml(src)}" alt="${this.escapeHtml(
            project.title
          )}" class="image-capture" loading="lazy">`
      )
      .join('');

    const statusTag =
      project.status === 'in-progress'
        ? `<span class="badge-statut en-cours"><span class="pulse-dot"></span>EN COURS</span>`
        : '';

    const badgesHtml = project.badges
      .slice(0, 2)
      .map((badge) => `<span>${this.escapeHtml(badge.toUpperCase())}</span>`)
      .join('');

    const displayTitle = project.shortTitle ?? project.title.toUpperCase();

    card.innerHTML = `
      <div class="galerie-sacadee">
        ${imagesHtml}
      </div>
      <div class="infos-survol">
        <div class="entete-survol">
          <span class="numero-projet">${this.escapeHtml(project.numberLabel)}</span>
          <h3>${this.escapeHtml(displayTitle)}</h3>
        </div>
        <div class="badges-survol">
          ${statusTag}
          ${badgesHtml}
        </div>
        <a href="projets.html" class="bouton-details">VOIR PLUS</a>
      </div>
    `;

    return card;
  }

  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
/**
 * SRP & DRY : Gère l'affichage des mentions légales (LCEN) et l'année courante
 * sur l'ensemble des pages du portfolio à partir d'une source unique.
 */
export class LegalModalController {
  private modalElement: HTMLElement | null = null;

  public init(): void {
    this.updateCopyrightYear();
    this.bindEvents();
  }

  private updateCopyrightYear(): void {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
      yearElement.textContent = String(new Date().getFullYear());
    }
  }

  private bindEvents(): void {
    document.addEventListener('click', (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest('[data-open-legal]')) {
        this.open();
        return;
      }

      if (target.closest('[data-close-legal]') || target === this.modalElement) {
        this.close();
      }
    });

    document.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape' && this.modalElement?.style.display === 'flex') {
        this.close();
      }
    });
  }

  private open(): void {
    if (!this.modalElement) {
      this.modalElement = this.createModalElement();
      document.body.appendChild(this.modalElement);
    }
    this.modalElement.style.display = 'flex';
  }

  private close(): void {
    if (this.modalElement) {
      this.modalElement.style.display = 'none';
    }
  }

  private createModalElement(): HTMLElement {
    const overlay = document.createElement('div');
    overlay.className = 'legal-modal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'legalModalTitle');

    overlay.innerHTML = `
      <div class="legal-modal-content fenetre-terminal">
        <div class="entete-terminal">
          <span class="point-terminal"></span>
          <span class="point-terminal"></span>
          <span class="point-terminal"></span>
          <span id="legalModalTitle" class="titre-terminal">mentions_legales.log</span>
          <button type="button" class="close-legal-btn" data-close-legal aria-label="Fermer les mentions légales">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="contenu-terminal legal-modal-body">
          <p><span class="invite-commande">&gt;</span> <strong>ÉDITEUR DU SITE :</strong> Lucas Couraudon (Site personnel non commercial)</p>
          <p><span class="invite-commande">&gt;</span> <strong>CONTACT :</strong> <a href="mailto:contact@lucascouraudon.fr">contact@lucascouraudon.fr</a></p>
          <p><span class="invite-commande">&gt;</span> <strong>HÉBERGEUR :</strong> OVH SAS — 2 rue Kellermann, 59100 Roubaix, France (Tél. : 1007)</p>
          <br>
          <p><span class="invite-commande">&gt;</span> <strong>PROPRIÉTÉ INTELLECTUELLE :</strong></p>
          <p class="legal-paragraphe">
            L'ensemble du code source, de la structure, des textes et des visuels de ce portfolio est la propriété exclusive de Lucas Couraudon, sauf mention contraire (logos et marques cités à titre de référence académique ou professionnelle). Toute reproduction sans autorisation préalable est interdite.
          </p>
          <br>
          <p><span class="invite-commande">&gt;</span> <strong>DONNÉES PERSONNELLES & COOKIES (RGPD) :</strong></p>
          <p class="legal-paragraphe">
            Ce site ne collecte aucune donnée personnelle à des fins commerciales et n'utilise aucun cookie traceur ou publicitaire.
          </p>
        </div>
      </div>
    `;

    return overlay;
  }
}
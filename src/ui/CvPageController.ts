/**
 * SRP : Gère les interactions de la page CV (basculer en mode économie d'encre
 * et déclencher l'export PDF / impression).
 */
export class CvPageController {
  private readonly themeToggle: HTMLInputElement | null;
  private readonly downloadButton: HTMLButtonElement | null;
  private readonly cvSheet: HTMLElement | null;

  constructor(
    toggleId = 'cvThemeToggle',
    downloadBtnId = 'cvDownloadBtn',
    sheetId = 'cvSheet'
  ) {
    this.themeToggle = document.getElementById(toggleId) as HTMLInputElement | null;
    this.downloadButton = document.getElementById(downloadBtnId) as HTMLButtonElement | null;
    this.cvSheet = document.getElementById(sheetId);
  }

  public init(): void {
    if (!this.cvSheet) return;

    this.themeToggle?.addEventListener('change', () => {
      const isLight = Boolean(this.themeToggle?.checked);
      this.cvSheet?.classList.toggle('theme-clair', isLight);
      document.body.classList.toggle('cv-theme-clair', isLight);
      this.themeToggle?.setAttribute('aria-checked', String(isLight));
    });

    this.downloadButton?.addEventListener('click', () => {
      const originalTitle = document.title;
      document.title = 'CV-CouraudonLucas';

      window.addEventListener(
        'afterprint',
        () => {
          document.title = originalTitle;
        },
        { once: true }
      );

      window.print();
    });
  }
}
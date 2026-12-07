interface Point {
  x: number;
  y: number;
}

interface BranchData {
  points: Point[];
  widthFactor: number;
}

/**
 * SRP : Génère et anime des éclairs fractals effilés avec illumination
 * atmosphérique synchronisée des nuages dans le hero.
 */
export class StormLightningController {
  private readonly container: HTMLElement | null;
  private timerId: number | null = null;
  private isRunning = false;

  constructor(containerId = 'storm-lightning-layer') {
    this.container = document.getElementById(containerId);
  }

  public init(): void {
    if (!this.container) {
      if (document.querySelector('.visuel-hero')) {
        console.warn('[StormLightningController] Conteneur #storm-lightning-layer introuvable.');
      }
      return;
    }

    this.isRunning = true;
    this.scheduleNextStrike(400);
  }

  public destroy(): void {
    this.isRunning = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private scheduleNextStrike(delayMs?: number): void {
    if (!this.isRunning) return;

    const nextDelay = delayMs ?? this.randomBetween(1200, 3200);
    this.timerId = window.setTimeout(() => {
      this.triggerStrike();
      this.scheduleNextStrike();
    }, nextDelay);
  }

  private triggerStrike(): void {
    if (!this.container || document.hidden) return;

    const rect = this.container.getBoundingClientRect();
    const width = Math.max(rect.width, window.innerWidth, 320);
    const height = Math.max(rect.height, window.innerHeight, 500);

    const startX = this.randomBetween(width * 0.12, width * 0.88);
    const startY = this.randomBetween(height * 0.03, height * 0.15);
    const endX = startX + this.randomBetween(-width * 0.16, width * 0.16);
    const endY = this.randomBetween(height * 0.6, height * 0.92);

    const trunkPoints = this.generateJaggedPath(
      { x: startX, y: startY },
      { x: endX, y: endY },
      Math.min(width * 0.11, 130),
      6
    );

    const branches = this.generateBranches(trunkPoints, width, height);
    const svg = this.buildLightningSvg(width, height, trunkPoints, branches);

    this.container.appendChild(svg);
    this.animateStrike(svg);
  }

  private generateJaggedPath(
    start: Point,
    end: Point,
    displacement: number,
    iterations: number
  ): Point[] {
    let points: Point[] = [start, end];
    let currentDisp = displacement;

    for (let i = 0; i < iterations; i++) {
      const nextPoints: Point[] = [points[0]];

      for (let j = 0; j < points.length - 1; j++) {
        const p1 = points[j];
        const p2 = points[j + 1];

        const midX = (p1.x + p2.x) * 0.5 + this.randomBetween(-currentDisp, currentDisp);
        const midY = (p1.y + p2.y) * 0.5 + this.randomBetween(-currentDisp * 0.2, currentDisp * 0.2);

        nextPoints.push({ x: midX, y: midY }, p2);
      }

      points = nextPoints;
      currentDisp *= 0.53;
    }

    return points;
  }

  private generateBranches(
    trunk: Point[],
    containerWidth: number,
    containerHeight: number
  ): BranchData[] {
    const branches: BranchData[] = [];
    const branchCount = Math.floor(this.randomBetween(3, 6));

    for (let i = 0; i < branchCount; i++) {
      const ratio = this.randomBetween(0.12, 0.72);
      const originIndex = Math.floor(trunk.length * ratio);
      const origin = trunk[originIndex];
      const direction = Math.random() > 0.5 ? 1 : -1;

      const branchEnd: Point = {
        x: origin.x + direction * this.randomBetween(containerWidth * 0.05, containerWidth * 0.16),
        y: origin.y + this.randomBetween(containerHeight * 0.08, containerHeight * 0.24)
      };

      const branchPoints = this.generateJaggedPath(
        origin,
        branchEnd,
        Math.min(containerWidth * 0.04, 45),
        4
      );

      branches.push({
        points: branchPoints,
        widthFactor: (1 - ratio * 0.5) * 0.55
      });

      if (Math.random() > 0.45 && branchPoints.length > 4) {
        const subOrigin = branchPoints[Math.floor(branchPoints.length * 0.45)];
        const subEnd: Point = {
          x: subOrigin.x + direction * this.randomBetween(25, 85),
          y: subOrigin.y + this.randomBetween(30, 90)
        };
        branches.push({
          points: this.generateJaggedPath(subOrigin, subEnd, 18, 3),
          widthFactor: 0.28
        });
      }
    }

    return branches;
  }

  private buildTaperedPathsMarkup(
    points: Point[],
    startWidth: number,
    endWidth: number,
    color: string,
    opacity = 1
  ): string {
    const segmentsCount = 8;
    const chunkSize = Math.max(1, Math.floor((points.length - 1) / segmentsCount));
    const paths: string[] = [];

    for (let i = 0; i < points.length - 1; i += chunkSize) {
      const slice = points.slice(i, Math.min(points.length, i + chunkSize + 1));
      if (slice.length < 2) continue;

      const progress = i / (points.length - 1);
      const strokeWidth = startWidth + (endWidth - startWidth) * progress;
      const d = slice
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
        .join(' ');

      paths.push(
        `<path d="${d}" fill="none" stroke="${color}" stroke-width="${strokeWidth.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}" />`
      );
    }

    return paths.join('');
  }

  private buildLightningSvg(
    width: number,
    height: number,
    trunk: Point[],
    branches: BranchData[]
  ): SVGSVGElement {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('class', 'eclair-svg');

    const origin = trunk[0];
    const uid = Math.random().toString(36).slice(2, 8);
    const cxPercent = ((origin.x / width) * 100).toFixed(1);
    const cyPercent = ((origin.y / height) * 100).toFixed(1);

    const branchesGlowMarkup = branches
      .map((b) =>
        this.buildTaperedPathsMarkup(b.points, 2.6 * b.widthFactor, 0.5, '#8b5cf6', 0.8)
      )
      .join('');

    const branchesCoreMarkup = branches
      .map((b) =>
        this.buildTaperedPathsMarkup(b.points, 1.2 * b.widthFactor, 0.25, '#ede9fe', 0.9)
      )
      .join('');

    const trunkOuterGlow = this.buildTaperedPathsMarkup(trunk, 7.0, 2.0, '#7c3aed', 0.65);
    const trunkInnerGlow = this.buildTaperedPathsMarkup(trunk, 3.8, 1.2, '#a855f7', 0.95);
    const trunkCore = this.buildTaperedPathsMarkup(trunk, 1.8, 0.55, '#ffffff', 1);

    svg.innerHTML = `
      <defs>
        <filter id="bolt-bloom-${uid}" filterUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">
          <feGaussianBlur stdDeviation="6" result="blurWide" />
          <feGaussianBlur stdDeviation="2" result="blurTight" />
          <feMerge>
            <feMergeNode in="blurWide" />
            <feMergeNode in="blurTight" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <radialGradient id="cloud-flash-${uid}" cx="${cxPercent}%" cy="${cyPercent}%" r="55%">
          <stop offset="0%" stop-color="#e9d5ff" stop-opacity="0.55" />
          <stop offset="24%" stop-color="#9333ea" stop-opacity="0.28" />
          <stop offset="58%" stop-color="#581c87" stop-opacity="0.1" />
          <stop offset="100%" stop-color="#06080d" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#cloud-flash-${uid})" />

      <g filter="url(#bolt-bloom-${uid})">
        ${branchesGlowMarkup}
        ${branchesCoreMarkup}
      </g>

      <g filter="url(#bolt-bloom-${uid})">
        ${trunkOuterGlow}
        ${trunkInnerGlow}
        ${trunkCore}
      </g>
    `;

    return svg;
  }

  private animateStrike(svg: SVGSVGElement): void {
    const hasRestrike = Math.random() > 0.3;

    const keyframes: Keyframe[] = hasRestrike
      ? [
          { opacity: 0, offset: 0 },
          { opacity: 1, offset: 0.05 },
          { opacity: 0.95, offset: 0.16 },
          { opacity: 0.25, offset: 0.26 },
          { opacity: 1, offset: 0.36 },
          { opacity: 0.85, offset: 0.52 },
          { opacity: 0.35, offset: 0.72 },
          { opacity: 0, offset: 1 }
        ]
      : [
          { opacity: 0, offset: 0 },
          { opacity: 1, offset: 0.06 },
          { opacity: 0.9, offset: 0.22 },
          { opacity: 0.45, offset: 0.55 },
          { opacity: 0, offset: 1 }
        ];

    const animation = svg.animate(keyframes, {
      duration: hasRestrike ? 850 : 600,
      easing: 'linear',
      fill: 'forwards'
    });

    animation.onfinish = () => svg.remove();
  }

  private randomBetween(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }
}
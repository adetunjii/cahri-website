/**
 * Canvas engine for the petri dish. Pure TypeScript, no React:
 * the component owns the canvas and the animation loop, this class owns the simulation.
 */
export type RGB = [number, number, number];
export interface Point { x: number; y: number }

interface Bacterium {
  x: number; y: number;      // position
  a: number; va: number;     // angle and angular velocity
  vx: number; vy: number;    // velocity
  len: number; w: number;    // body length and width
  d: number;                 // depth 0..1 (affects speed and opacity)
  col: RGB;
  specks: Array<[number, number, number]>;
  s: number;                 // grow-in scale 0..1
  flagellum: boolean; pili: boolean; phase: number;
}

const PALETTE: RGB[] = [[250, 244, 226], [226, 245, 110], [196, 166, 240]];
const MAX_BACTERIA = 34;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pickColour = (): RGB => {
  const r = Math.random();
  return r < 0.45 ? PALETTE[0]! : r < 0.8 ? PALETTE[1]! : PALETTE[2]!;
};
/** Blend a colour towards `target` (0..255) by `amount`; returns "r,g,b". */
const mix = (c: RGB, target: number, amount: number) =>
  c.map((v) => Math.round(v + (target - v) * amount)).join(',');

export class BacteriaField {
  private size = 0;
  private bugs: Bacterium[] = [];

  constructor(private readonly ctx: CanvasRenderingContext2D) {}

  get dimension() { return this.size; }

  resize(size: number, dpr: number) {
    const canvas = this.ctx.canvas;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.size = size;
    const count = size < 400 ? 11 : 17;
    this.bugs = Array.from({ length: count }, () => this.create());
    this.sortByDepth();
  }

  /** Add a new bacterium that grows in at `at`. */
  spawn(at: Point) {
    if (this.bugs.length >= MAX_BACTERIA) this.bugs.splice(Math.floor(Math.random() * (this.bugs.length - 1)), 1);
    this.bugs.push(this.create(at));
    this.sortByDepth();
  }

  /** Advance the simulation one frame. Bacteria flee the pointer. */
  update(pointer: Point | null) {
    const S = this.size;
    const reach = S * 0.35;
    for (const b of this.bugs) {
      if (pointer) {
        const dx = b.x - pointer.x, dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < reach) {
          const f = ((reach - dist) / reach) * 0.8;
          b.vx += (dx / dist) * f; b.vy += (dy / dist) * f;
          b.va += (dx * dy > 0 ? 1 : -1) * f * 0.004;
        }
      }
      b.vx *= 0.985; b.vy *= 0.985; b.va *= 0.985;
      if (Math.hypot(b.vx, b.vy) < 0.1) { b.vx += (Math.random() - 0.5) * 0.02; b.vy += (Math.random() - 0.5) * 0.02; }
      b.x += b.vx * (0.5 + b.d); b.y += b.vy * (0.5 + b.d);
      b.a += b.va + 0.0008;
      const e = b.len;
      if (b.x < -e) b.x = S + e; if (b.x > S + e) b.x = -e;
      if (b.y < -e) b.y = S + e; if (b.y > S + e) b.y = -e;
    }
  }

  render(seconds: number) {
    const { ctx: x, size: S } = this;
    const T = seconds;
    x.clearRect(0, 0, S, S);
    for (const b of this.bugs) {
      const k = b.col, L = b.len, W = b.w;
      const key = k.join(',');
      x.save();
      x.translate(b.x, b.y);
      x.rotate(b.a);
      if (b.s < 1) { b.s = Math.min(1, b.s + 0.04); x.scale(b.s, b.s); }
      const jelly = Math.sin(T * 3 + b.x) * 0.04;
      x.scale(1 + jelly, 1 - jelly);
      const al = 0.6 + b.d * 0.4;

      // soft contact shadow on the agar
      x.globalAlpha = 0.32 * al; x.fillStyle = 'rgb(40,10,70)';
      x.beginPath(); x.roundRect(-L / 2 + W * 0.12, -W / 2 + W * 0.3, L, W, W / 2); x.fill();

      if (b.flagellum) {
        x.globalAlpha = 0.6 * al; x.strokeStyle = `rgb(${key})`;
        x.lineWidth = Math.max(1, W * 0.07); x.lineCap = 'round';
        x.beginPath(); x.moveTo(-L / 2, 0);
        for (let i = 1; i <= 16; i++) { const p = i / 16; x.lineTo(-L / 2 - p * L * 1.1, Math.sin(p * 9 - T * 6 + b.phase) * W * 0.35 * p); }
        x.stroke();
      }
      if (b.pili) {
        x.globalAlpha = 0.4 * al; x.strokeStyle = `rgb(${key})`; x.lineWidth = 1;
        for (let j = 0; j < 12; j++) {
          const px = -L / 2 + W * 0.4 + ((L - W * 0.8) * j) / 11, sg = j % 2 ? 1 : -1;
          const h = W * (0.3 + 0.25 * Math.abs(Math.sin(j * 2.3 + T)));
          x.beginPath(); x.moveTo(px, (sg * W) / 2); x.lineTo(px + W * 0.1, sg * (W / 2 + h)); x.stroke();
        }
      }

      // translucent body
      x.globalAlpha = al;
      const body = x.createLinearGradient(0, -W / 2, 0, W / 2);
      body.addColorStop(0, `rgba(${mix(k, 255, 0.45)},.95)`);
      body.addColorStop(0.5, `rgba(${key},.88)`);
      body.addColorStop(1, `rgba(${mix(k, 40, 0.5)},.9)`);
      x.fillStyle = body;
      x.beginPath(); x.roundRect(-L / 2, -W / 2, L, W, W / 2); x.fill();
      x.lineWidth = Math.max(1, W * 0.06); x.strokeStyle = 'rgba(255,255,255,.55)'; x.stroke();

      // inner membrane, nucleoid and granules
      x.strokeStyle = `rgba(${mix(k, 40, 0.5)},.35)`; x.lineWidth = 1;
      x.beginPath(); x.roundRect(-L / 2 + W * 0.14, -W / 2 + W * 0.14, L - W * 0.28, W * 0.72, W * 0.36); x.stroke();
      x.strokeStyle = `rgba(${mix(k, 40, 0.6)},.45)`; x.lineWidth = Math.max(1, W * 0.08);
      x.beginPath();
      for (let m = 0; m <= 14; m++) {
        const u = m / 14, sx = -L * 0.3 + u * L * 0.6, sy = Math.sin(u * 12 + b.phase) * W * 0.14;
        if (m) x.lineTo(sx, sy); else x.moveTo(sx, sy);
      }
      x.stroke();
      x.fillStyle = `rgba(${mix(k, 40, 0.55)},.4)`;
      for (const [sx, sy, r] of b.specks) { x.beginPath(); x.arc(sx, sy * 1.2, r * 0.8, 0, Math.PI * 2); x.fill(); }

      // specular streak
      const hl = x.createLinearGradient(-L * 0.3, 0, L * 0.3, 0);
      hl.addColorStop(0, 'rgba(255,255,255,0)'); hl.addColorStop(0.5, 'rgba(255,255,255,.75)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = hl;
      x.beginPath(); x.roundRect(-L * 0.32, -W * 0.36, L * 0.64, W * 0.14, W * 0.07); x.fill();
      x.restore();
    }
  }

  private create(at?: Point): Bacterium {
    const S = this.size;
    const spawned = !!at;
    const d = spawned ? rand(0.5, 1) : Math.random();
    const len = S * (spawned ? rand(0.14, 0.28) : rand(0.14, 0.3)) * (0.65 + d * 0.5);
    const speed = spawned ? 1.2 : 0.3;
    return {
      x: at?.x ?? Math.random() * S, y: at?.y ?? Math.random() * S,
      a: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * (spawned ? 0.01 : 0.004),
      vx: (Math.random() - 0.5) * speed, vy: (Math.random() - 0.5) * speed,
      len, w: len * 0.3, d, col: pickColour(),
      specks: Array.from({ length: 18 }, () => [rand(-0.4, 0.4) * len, rand(-0.085, 0.085) * len, rand(0.5, 2.1)] as [number, number, number]),
      s: spawned ? 0 : 1,
      flagellum: Math.random() < 0.45, pili: Math.random() < 0.35, phase: Math.random() * Math.PI * 2,
    };
  }

  private sortByDepth() { this.bugs.sort((a, b) => a.d - b.d); }
}

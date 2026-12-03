/**
 * madcreative — floating hero shapes with gentle physics.
 * Framework-agnostic reference, ported from the approved design prototype.
 *
 * Behaviour:
 * - Four shapes drift slowly inside the hero stage, bounce softly off its edges and each other.
 * - Pointer/touch down on a shape pushes it smoothly AWAY from the touch point (±~26° random),
 *   with a little spin; it eases back to its cruising speed over a few seconds.
 * - Keyboard: each shape is a <button>; Enter/Space nudges it in a random direction.
 * - prefers-reduced-motion: no drift (cruise speed 0); nudges still work and settle.
 * - Positions are applied with transform only (no layout), one rAF loop, no React re-renders.
 *
 * Usage (React): render one <button> per shape absolutely positioned at left:0;top:0 inside a
 * position:relative stage, collect their refs, then:
 *   useEffect(() => { const fs = new FloatingShapes(stageEl, buttonEls, SHAPES); return () => fs.destroy(); }, []);
 */

export interface ShapeDef {
  label: string;      // aria-label, e.g. "Nudge the teal sphere"
  w: number; h: number;
  r: number;          // collision radius (≈ min(w,h)/2)
  x: number; y: number; // start position of the top-left corner, px within the stage
  rot: number;        // start rotation, degrees
  spin: number;       // resting spin, degrees per second
  cruise: number;     // drifting speed, px per second
  dir: number;        // start heading, degrees
  seed: number;       // wander phase
}

/** The four approved shapes (stage designed at ~1296 × 620). */
export const SHAPES: ShapeDef[] = [
  { label: 'Nudge the teal sphere',  w: 420, h: 420, r: 200, x: 100, y: 70,  rot: 0,   spin: 0,  cruise: 16, dir: 25,  seed: 0.3 },
  { label: 'Nudge the pink sphere',  w: 300, h: 300, r: 145, x: 520, y: 230, rot: 0,   spin: 0,  cruise: 20, dir: 200, seed: 1.7 },
  { label: 'Nudge the gold capsule', w: 230, h: 360, r: 150, x: 950, y: 60,  rot: 18,  spin: 3,  cruise: 14, dir: 140, seed: 2.9 },
  { label: 'Nudge the blue tile',    w: 140, h: 140, r: 74,  x: 820, y: 420, rot: -14, spin: -5, cruise: 22, dir: 290, seed: 4.1 },
];
// Looks (CSS on each button): see design-tokens.css
//   teal   → border-radius 50%;   background var(--mc-orb-teal);      box-shadow var(--mc-shadow-teal)
//   pink   → border-radius 50%;   background var(--mc-orb-pink);      box-shadow var(--mc-shadow-pink)
//   gold   → border-radius 120px; background var(--mc-capsule-gold);  box-shadow var(--mc-shadow-gold)
//   blue   → border-radius 36px;  background var(--mc-tile-blue);     box-shadow var(--mc-shadow-blue)

// Tuning constants (keep movement smooth and gentle)
const SLOW_DOWN = 0.9;        // how fast extra speed bleeds back to cruise (per second, exponential)
const SPEED_UP = 0.6;         // how fast a slow shape regains cruise speed
const WANDER = 0.12;          // gentle heading drift
const WALL_MARGIN = 0.6;      // centre may come within r*0.6 of an edge (shapes overlap the edge a little)
const WALL_BOUNCE = 0.85;     // restitution off walls
const OVERLAP = 0.85;         // shapes may overlap 15% before they push apart
const PUSH = 0.25;            // positional correction per frame on overlap
const BOUNCE = 1.6;           // (1 + restitution) for shape-to-shape impulses
const NUDGE_SPEED = 230;      // px/s added by a tap
const NUDGE_TIME = 0.35;      // seconds the tap's push is spread over (smooth, not a jolt)
const NUDGE_SPREAD = 0.9;     // radians of random angle added to the push direction (±0.45)
const NUDGE_SPIN = 70;        // max extra spin, degrees/s (±35)
const SPIN_SETTLE = 0.8;      // how fast spin returns to resting spin

interface Body extends ShapeDef { vx: number; vy: number; vr: number; t: number; ax: number; ay: number; pt: number; }

export class FloatingShapes {
  private bodies: Body[];
  private raf = 0;
  private last = 0;
  private calm: boolean;
  private cleanups: Array<() => void> = [];

  constructor(private stage: HTMLElement, private els: HTMLElement[], defs: ShapeDef[] = SHAPES) {
    this.calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.bodies = defs.map((d) => {
      const a = (d.dir * Math.PI) / 180;
      return { ...d, vx: Math.cos(a) * d.cruise, vy: Math.sin(a) * d.cruise, vr: d.spin, t: 0, ax: 0, ay: 0, pt: 0 };
    });
    els.forEach((el, i) => {
      const down = (e: PointerEvent) => this.nudge(i, e.clientX, e.clientY);
      const click = (e: MouseEvent) => { if (e.detail === 0) this.nudge(i); }; // keyboard activation
      el.addEventListener('pointerdown', down);
      el.addEventListener('click', click);
      this.cleanups.push(() => { el.removeEventListener('pointerdown', down); el.removeEventListener('click', click); });
    });
    this.paint();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  destroy() { cancelAnimationFrame(this.raf); this.cleanups.forEach((c) => c()); }

  nudge(i: number, clientX?: number, clientY?: number) {
    const b = this.bodies[i];
    let dx = 0, dy = 0;
    if (clientX !== undefined && clientY !== undefined) {
      const rect = this.stage.getBoundingClientRect();
      dx = b.x + b.w / 2 - (clientX - rect.left);
      dy = b.y + b.h / 2 - (clientY - rect.top);
    }
    let a = dx || dy ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;
    a += (Math.random() - 0.5) * NUDGE_SPREAD;
    b.ax = (Math.cos(a) * NUDGE_SPEED) / NUDGE_TIME;
    b.ay = (Math.sin(a) * NUDGE_SPEED) / NUDGE_TIME;
    b.pt = NUDGE_TIME;
    b.vr += (Math.random() - 0.5) * NUDGE_SPIN;
  }

  private tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    if (dt) this.step(dt);
    this.raf = requestAnimationFrame(this.tick);
  };

  private step(dt: number) {
    const W = this.stage.clientWidth, H = this.stage.clientHeight;
    const bs = this.bodies;
    for (const b of bs) {
      if (b.pt > 0) { const k = Math.min(dt, b.pt); b.vx += b.ax * k; b.vy += b.ay * k; b.pt -= k; }
      const s = Math.hypot(b.vx, b.vy) || 0.0001;
      const cruise = this.calm ? 0 : b.cruise;
      const ns = s > cruise
        ? cruise + (s - cruise) * Math.exp(-SLOW_DOWN * dt)
        : s + (cruise - s) * (1 - Math.exp(-SPEED_UP * dt));
      b.t += dt;
      const ang = Math.atan2(b.vy, b.vx) + (this.calm ? 0 : Math.sin(b.t * 0.35 + b.seed) * WANDER * dt);
      b.vx = Math.cos(ang) * ns; b.vy = Math.sin(ang) * ns;
      b.x += b.vx * dt; b.y += b.vy * dt;
      b.vr = b.spin + (b.vr - b.spin) * Math.exp(-SPIN_SETTLE * dt);
      b.rot += b.vr * dt;
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2, m = b.r * WALL_MARGIN;
      if (cx < m) { b.x += m - cx; b.vx = Math.abs(b.vx) * WALL_BOUNCE; }
      if (cx > W - m) { b.x -= cx - (W - m); b.vx = -Math.abs(b.vx) * WALL_BOUNCE; }
      if (cy < m) { b.y += m - cy; b.vy = Math.abs(b.vy) * WALL_BOUNCE; }
      if (cy > H - m) { b.y -= cy - (H - m); b.vy = -Math.abs(b.vy) * WALL_BOUNCE; }
    }
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      const p = bs[i], q = bs[j];
      const dx = q.x + q.w / 2 - (p.x + p.w / 2), dy = q.y + q.h / 2 - (p.y + p.h / 2);
      const d = Math.hypot(dx, dy) || 0.001, min = (p.r + q.r) * OVERLAP;
      if (d < min) {
        const nx = dx / d, ny = dy / d, o = (min - d) * PUSH;
        p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o;
        const rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rv < 0) { const imp = (-BOUNCE * rv) / 2; p.vx -= imp * nx; p.vy -= imp * ny; q.vx += imp * nx; q.vy += imp * ny; }
      }
    }
    this.paint();
  }

  private paint() {
    this.bodies.forEach((b, i) => {
      const el = this.els[i];
      if (el) el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot.toFixed(2)}deg)`;
    });
  }
}

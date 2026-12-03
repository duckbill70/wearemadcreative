import { useEffect, useRef, type CSSProperties } from 'react';
import { FloatingShapes, SHAPES, type ShapeDef } from '../lib/floatingShapes';
import styles from './ShapeStage.module.css';

/** Width the shape set was designed for (1360px container minus 2 × 32px padding). */
const DESIGN_WIDTH = 1296;
const MIN_SCALE = 0.45;
/** Rebuild the physics when the stage width changes by more than this fraction. */
const REBUILD_AT = 0.15;

const LOOKS = [styles.teal, styles.pink, styles.gold, styles.blue];
const PILLS = ['Websites', 'Design', 'Marketing', 'Mentoring'];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Scale the approved shape set to the stage: k = clamp(stageWidth / 1296, 0.45, 1). */
function scaledShapes(stageWidth: number, calm: boolean): ShapeDef[] {
  const k = clamp(stageWidth / DESIGN_WIDTH, MIN_SCALE, 1);
  return SHAPES.map((s) => ({
    ...s,
    w: s.w * k,
    h: s.h * k,
    r: s.r * k,
    x: s.x * k,
    y: s.y * k,
    // Under reduced motion, start still and don't keep a resting spin; nudges still work and settle.
    ...(calm ? { cruise: 0, spin: 0 } : null),
  }));
}

export function ShapeStage() {
  const stageRef = useRef<HTMLElement>(null);
  const shapeRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = shapeRefs.current.filter((el): el is HTMLButtonElement => el !== null);
    if (!stage || els.length !== SHAPES.length) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let shapes: FloatingShapes | null = null;
    let builtWidth = 0;

    const build = () => {
      shapes?.destroy();
      builtWidth = stage.clientWidth;
      const defs = scaledShapes(builtWidth, calm);
      defs.forEach((d, i) => {
        els[i].style.width = `${d.w}px`;
        els[i].style.height = `${d.h}px`;
      });
      shapes = new FloatingShapes(stage, els, defs);
    };

    build();

    const observer = new ResizeObserver(() => {
      const width = stage.clientWidth;
      if (builtWidth > 0 && Math.abs(width - builtWidth) / builtWidth > REBUILD_AT) build();
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
      shapes?.destroy();
    };
  }, []);

  return (
    <section ref={stageRef} className={styles.stage} aria-label="Studio reel">
      {SHAPES.map((s, i) => (
        <button
          key={s.label}
          ref={(el) => {
            shapeRefs.current[i] = el;
          }}
          type="button"
          aria-label={s.label}
          className={`${styles.shape} ${LOOKS[i]}`}
          // Start positions for the first paint and the no-JavaScript fallback; the physics takes over on load.
          style={{ '--w': s.w, '--h': s.h, '--x': s.x, '--y': s.y, '--rot': s.rot } as CSSProperties}
        />
      ))}

      <div className={styles.overlay}>
        <ul className={styles.pills}>
          {PILLS.map((p) => (
            <li key={p} className={styles.pill}>
              {p}
            </li>
          ))}
        </ul>
        <p className={styles.award}>
          <span aria-hidden="true">★ </span>Most Enthusiastic Mentor 2025 · Digital Boost
        </p>
      </div>
    </section>
  );
}

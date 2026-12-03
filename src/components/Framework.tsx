import { useRef, useState, type KeyboardEvent } from 'react';
import styles from './Framework.module.css';

const STEPS = [
  {
    num: '01',
    title: 'Learn first. Always.',
    body: 'A no-obligation discovery call about your business, customers, competitors and ambitions, before anyone touches the visuals.',
    orb: 'var(--mc-orb-teal)',
    glow: 'rgba(57, 192, 196, .45)',
  },
  {
    num: '02',
    title: 'Immerse in your world',
    body: 'Keywords, content, photography and a detailed brief. We learn, engage and immerse ourselves until we can speak like you.',
    orb: 'var(--mc-orb-pink)',
    glow: 'rgba(239, 178, 217, .45)',
  },
  {
    num: '03',
    title: 'Find the bold idea',
    body: 'Bespoke design that captures the imagination and translates the brief into something eye-catching, with a purpose.',
    orb: 'var(--mc-orb-gold)',
    glow: 'rgba(233, 196, 106, .45)',
  },
  {
    num: '04',
    title: 'Build with you',
    body: 'We manage the whole project, inception to launch, and keep in regular contact so you always know what’s happening.',
    orb: 'var(--mc-orb-lavender)',
    glow: 'rgba(157, 171, 230, .45)',
  },
  {
    num: '05',
    title: 'Grow together',
    body: 'After launch we stay in touch, teach you to manage your new tool, and mentor you as the business grows.',
    orb: 'var(--mc-orb-green)',
    glow: 'rgba(127, 211, 166, .45)',
  },
];

const tabId = (i: number) => `framework-tab-${i}`;
const PANEL_ID = 'framework-panel';

export function Framework() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = STEPS[active];

  const select = (i: number) => {
    const next = (i + STEPS.length) % STEPS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  // ARIA tabs pattern, automatic activation. The list is vertical, but left/right also work.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(active + 1),
      ArrowRight: () => select(active + 1),
      ArrowUp: () => select(active - 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(STEPS.length - 1),
    };
    const action = keys[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  return (
    <section id="framework" className={styles.panel} aria-labelledby="framework-title">
      <div className={styles.left}>
        <p className={styles.label}>The framework</p>
        <h2 id="framework-title" className={styles.title}>
          Our learn-to-launch framework.
        </h2>
        <div
          role="tablist"
          aria-label="Framework steps"
          aria-orientation="vertical"
          className={styles.tabs}
          onKeyDown={onKeyDown}
        >
          {STEPS.map((s, i) => (
            <button
              key={s.num}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={PANEL_ID}
              tabIndex={i === active ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(i)}
            >
              <span className={styles.tabNum}>{s.num}</span>
              {s.title}
            </button>
          ))}
        </div>
      </div>

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(active)} tabIndex={0} className={styles.stagePanel}>
        {/* One orb per step, stacked; opacity cross-fades because gradients can't transition. */}
        <div className={styles.orbs} aria-hidden="true">
          {STEPS.map((s, i) => (
            <span
              key={s.num}
              className={styles.orb}
              style={{ background: s.orb, boxShadow: `0 40px 120px ${s.glow}`, opacity: i === active ? 1 : 0 }}
            />
          ))}
        </div>
        <div className={styles.card}>
          <p className={styles.cardLabel}>
            {step.num} — {step.title}
          </p>
          <p className={styles.cardBody}>{step.body}</p>
        </div>
      </div>
    </section>
  );
}

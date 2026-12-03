import styles from './Positioning.module.css';

const POINTS = [
  { num: '01', title: 'A fresh approach', body: 'No templates, no recycled ideas. Everything starts from your brief.' },
  { num: '02', title: 'Creative craft', body: 'Eye-catching design that engages, makes people smile and sells.' },
  { num: '03', title: 'Growth you can see', body: 'Built so customers move from discovery to action.' },
];

export function Positioning() {
  return (
    <section id="about" className={styles.section} aria-labelledby="positioning-title">
      <h2 id="positioning-title" className={styles.title}>
        Shaping how local brands are seen, trusted, <span className={styles.muted}>and chosen.</span>
      </h2>
      <div className={styles.body}>
        <p className={styles.intro}>
          Every business is different and deserves a fresh approach. That’s why we take time to learn, engage and
          immerse ourselves in your world before anyone opens a design file.
        </p>
        <ul className={styles.points}>
          {POINTS.map((p) => (
            <li key={p.num}>
              <p className={styles.num}>{p.num} —</p>
              <h3 className={styles.pointTitle}>{p.title}</h3>
              <p className={styles.pointBody}>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

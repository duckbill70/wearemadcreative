import styles from './HeroHeadline.module.css';

export function HeroHeadline() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>
        A Kent creative studio <span className={styles.muted}>where ambitious small businesses get</span>
        <br />
        big-brand thinking.
      </h1>
    </section>
  );
}

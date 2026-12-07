import type { ReactNode } from 'react';
import styles from './PageIntro.module.css';

interface PageIntroProps {
  label: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  back?: { href: string; label: string };
}

/** The top of an inner page: optional back link, spaced label, H1 and an optional lede. */
export function PageIntro({ label, title, children, back }: PageIntroProps) {
  return (
    <header className={styles.intro}>
      {back && (
        <a className={styles.back} href={back.href}>
          <span aria-hidden="true">← </span>
          {back.label}
        </a>
      )}
      <p className={styles.label}>{label}</p>
      <h1 className={styles.title}>{title}</h1>
      {children && <div className={styles.lede}>{children}</div>}
    </header>
  );
}

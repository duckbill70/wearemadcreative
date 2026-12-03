import { siteConfig } from '../config';
import { links } from '../links';
import styles from './ClosingCta.module.css';

export function ClosingCta() {
  return (
    <section id="contact" className={styles.panel} aria-labelledby="cta-title">
      <div className={styles.orb} aria-hidden="true" />
      <p className={styles.pill}>
        Made by humans in Kent. <a href={links.chat}>Chat with us →</a>
      </p>
      <h2 id="cta-title" className={styles.title}>
        Ready for business change? Let’s talk.
      </h2>
      <div className={styles.buttons}>
        <a className={styles.primary} href={links.discoveryCall}>
          Book a discovery call
        </a>
        <a className={styles.secondary} href={links.email}>
          {siteConfig.brand.email}
        </a>
      </div>
    </section>
  );
}

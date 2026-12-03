import { links } from '../links';
import styles from './Footer.module.css';

export function Footer({ onPrivacyPage = false }: { onPrivacyPage?: boolean }) {
  return (
    <footer className={styles.footer}>
      <p>© madcreative · Kent, UK</p>
      <a href={links.privacy} aria-current={onPrivacyPage ? 'page' : undefined}>
        Privacy policy
      </a>
    </footer>
  );
}

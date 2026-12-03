import { links } from '../links';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© madcreative · Kent, UK</p>
      <a href={links.privacy}>Privacy policy</a>
    </footer>
  );
}

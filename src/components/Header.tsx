import { useEffect, useRef, useState } from 'react';
import { links } from '../links';
import styles from './Header.module.css';

// The approved design shows Services as the current item.
const CURRENT = 'services';

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={styles.header}>
      <a className={styles.logo} href={links.home}>
        madcreative<sup>®</sup>
      </a>

      <nav id="main-nav" aria-label="Main" className={`${styles.nav} ${open ? styles.open : ''}`}>
        <ul className={styles.list}>
          {links.nav.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={`${styles.item} ${item.id === CURRENT ? styles.current : ''}`}
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a className={`${styles.login} ${styles.menuOnly}`} href={links.clientLogin} onClick={close}>
          Client login
        </a>
      </nav>

      <div className={styles.actions}>
        <a className={`${styles.login} ${styles.desktopOnly}`} href={links.clientLogin}>
          Client login
        </a>
        <a className={styles.cta} href={links.startProject}>
          Start your project
        </a>
        <button
          ref={buttonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={styles.burger} aria-hidden="true" />
          <span className="visually-hidden">Menu</span>
        </button>
      </div>
    </header>
  );
}

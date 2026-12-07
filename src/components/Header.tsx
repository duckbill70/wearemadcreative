import { useEffect, useRef, useState } from 'react';
import { links } from '../links';
import styles from './Header.module.css';

export type NavId = (typeof links.nav)[number]['id'];

interface HeaderProps {
  /** The nav item shown as current (the black pill). The approved home design shows Services. */
  current?: NavId;
}

/** "Client login": greyed out and disabled until the portal is live (links.clientLoginEnabled). */
function ClientLogin({ className, onClick }: { className: string; onClick?: () => void }) {
  if (links.clientLoginEnabled) {
    return (
      <a className={className} href={links.clientLogin} onClick={onClick}>
        Client login
      </a>
    );
  }
  // A link with no href isn't focusable or clickable; aria-disabled tells assistive tech it's unavailable.
  return (
    <a className={`${className} ${styles.disabled}`} role="link" aria-disabled="true" title="Client login is coming soon">
      Client login
    </a>
  );
}

export function Header({ current }: HeaderProps) {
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
                className={`${styles.item} ${item.id === current ? styles.current : ''}`}
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ClientLogin className={`${styles.login} ${styles.menuOnly}`} onClick={close} />
      </nav>

      <div className={styles.actions}>
        <ClientLogin className={`${styles.login} ${styles.desktopOnly}`} />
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

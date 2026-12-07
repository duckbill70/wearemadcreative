import type { CSSProperties } from 'react';
import { coverOf, projectBySlug } from '../content/projects';
import { links } from '../links';
import { Picture } from './Picture';
import styles from './Work.module.css';

interface Project {
  slug: string;
  name: string;
  services: string;
  /** Placeholder art, shown only if the project has no imported photography. */
  placeholder: { bg: string; shape: CSSProperties };
}

const PROJECTS: Project[] = [
  {
    slug: 'royal-engineers',
    name: 'Royal Engineers Museum',
    services: 'Exhibition, print & illustrated map',
    placeholder: {
      bg: '#DCE9EC',
      shape: { left: '18%', top: '18%', width: '64%', height: '64%', borderRadius: '50%', background: 'var(--mc-orb-teal)' },
    },
  },
  {
    slug: 'butterstone-pet-boarding',
    name: 'Butterstone Pet Boarding',
    services: 'Rebrand, uniform & website',
    placeholder: {
      bg: '#F4E4EE',
      shape: {
        left: '25%',
        top: '12%',
        width: '50%',
        height: '76%',
        borderRadius: '200px',
        transform: 'rotate(-20deg)',
        background: 'var(--mc-orb-pink)',
      },
    },
  },
  {
    slug: 'amethyst-horticulture',
    name: 'Amethyst Horticulture',
    services: 'Trade ordering website',
    placeholder: {
      bg: '#F3EEDC',
      shape: {
        left: '20%',
        top: '20%',
        width: '60%',
        height: '60%',
        borderRadius: '48px',
        transform: 'rotate(12deg)',
        background: 'linear-gradient(145deg, #FFFFFF, #F6E7B8 40%, var(--mc-gold))',
      },
    },
  },
  {
    slug: 'be-spoke-strategies',
    name: 'be.spoke strategies',
    services: 'Logo, branding & website',
    placeholder: {
      bg: '#E5E8F6',
      shape: { left: '30%', top: '15%', width: '40%', height: '70%', borderRadius: '50%', background: 'var(--mc-orb-lavender)' },
    },
  },
];

export function Work() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <p className="section-label">Our work</p>
      <h2 id="work-title" className={styles.title}>
        Making Kent brands a little madder.
      </h2>
      <ul className={styles.grid}>
        {PROJECTS.map((p) => {
          // Real photography, imported from the old site (scripts/import-content.mjs)
          const project = projectBySlug(p.slug);
          const photo = project && coverOf(project);
          return (
            <li key={p.slug}>
              <a className={styles.card} href={links.project(p.slug)}>
                <span className={styles.media} style={{ background: p.placeholder.bg }}>
                  {photo ? (
                    <Picture img={photo} sizes="(max-width: 767px) 100vw, 648px" alt="" className={styles.photo} />
                  ) : (
                    <>
                      <span className={styles.shape} style={p.placeholder.shape} aria-hidden="true" />
                      <span className={styles.glass}>Project imagery</span>
                    </>
                  )}
                </span>
                <span className={styles.meta}>
                  <span className={styles.name}>{p.name}</span>
                  <span className={styles.services}>{p.services}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

import { siteConfig } from '../config';
import { links } from '../links';
import styles from './Services.module.css';

const { mentoring, currency } = siteConfig;

const SERVICES = [
  {
    slug: 'websites',
    orb: 'var(--mc-orb-teal)',
    name: 'Websites',
    body: 'Bespoke, responsive, fully accessible sites with keyword-rich content, managed from inception to launch.',
    tags: ['Web design', 'SEO', 'Hosting'],
  },
  {
    slug: 'design',
    orb: 'var(--mc-orb-pink)',
    name: 'Design',
    body: 'Branding, logos, brochures, billboards, exhibition artwork and illustrated maps.',
    tags: ['Identity', 'Print', 'Maps'],
  },
  {
    slug: 'marketing',
    orb: 'var(--mc-orb-gold)',
    name: 'Marketing',
    body: 'Social, newsletters, blogs and campaigns built for an AI-filtered world.',
    tags: ['Social', 'Email', 'Content'],
  },
  {
    slug: 'mentoring',
    orb: 'var(--mc-orb-lavender)',
    name: 'Mentoring',
    body: `Workshops and monthly mentoring, ${mentoring.sessions} one-hour sessions for ${currency}${mentoring.priceMonthly}.`,
    tags: ['Workshops', '1:1'],
  },
];

export function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <h2 id="services-title" className="section-label">
        Our services
      </h2>
      <ul className={styles.list}>
        {SERVICES.map((s) => (
          <li key={s.slug} id={s.slug === 'mentoring' ? 'mentoring' : undefined}>
            <a className={styles.row} href={links.service(s.slug)}>
              <span className={styles.orb} style={{ background: s.orb }} aria-hidden="true" />
              <h3 className={styles.name}>{s.name}</h3>
              <p className={styles.body}>{s.body}</p>
              <ul className={styles.tags} aria-label={`${s.name} services`}>
                {s.tags.map((t) => (
                  <li key={t} className={styles.tag}>
                    {t}
                  </li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

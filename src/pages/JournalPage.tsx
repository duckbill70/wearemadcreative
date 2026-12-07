import { Layout } from '../components/Layout';
import { PageIntro } from '../components/PageIntro';
import { ArticleCard, ProjectCard } from '../components/Cards';
import { Picture } from '../components/Picture';
import { ClosingCta } from '../components/ClosingCta';
import { approach, formatDate, posts, projects, type Approach } from '../content/journal';
import { links } from '../links';
import styles from './JournalPage.module.css';

const JUMP = [
  { href: '#articles', label: 'Articles' },
  { href: '#projects', label: 'Projects' },
  { href: '#design', label: 'Design' },
  { href: '#marketing', label: 'Marketing' },
];

function ApproachPanel({ id, a }: { id: string; a: Approach }) {
  return (
    <section id={id} className={styles.approach} aria-labelledby={`${id}-title`}>
      <div className={styles.approachText}>
        <p className={styles.kicker}>How we think</p>
        <h2 id={`${id}-title`} className={styles.approachTitle}>
          {a.title}
        </h2>
        {a.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {a.quote && (
          <figure className={styles.quote}>
            <blockquote>“{a.quote.text}”</blockquote>
            <figcaption>{a.quote.by}</figcaption>
          </figure>
        )}
        {a.list && (
          <ul className={styles.list}>
            {a.list.map(([lead, rest]) => (
              <li key={lead}>
                <strong>{lead}</strong> {rest}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ul className={styles.approachImages}>
        {a.images.map((img) => (
          <li key={img.src}>
            <Picture img={img} sizes="(max-width: 767px) 50vw, (max-width: 1199px) 45vw, 300px" className={styles.approachImg} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function JournalPage() {
  const [latest, ...rest] = posts;
  return (
    <Layout current="journal">
      <PageIntro
        label="Journal"
        title={
          <>
            Ideas, projects and advice <span className="muted">from a Kent creative studio.</span>
          </>
        }
      >
        <nav aria-label="Journal sections">
          <ul className={styles.jump}>
            {JUMP.map((j) => (
              <li key={j.href}>
                <a href={j.href}>{j.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <section id="articles" className={styles.section} aria-labelledby="articles-title">
        <div className={styles.sectionHead}>
          <h2 id="articles-title" className={styles.sectionTitle}>
            Articles
          </h2>
          <p className={styles.count}>{posts.length} articles</p>
        </div>

        <a className={styles.featured} href={links.article(latest.slug)}>
          {latest.cover && (
            <span className={styles.featuredMedia}>
              <Picture img={latest.cover} sizes="(max-width: 767px) 100vw, 640px" alt="" className={styles.featuredImg} eager />
            </span>
          )}
          <span className={styles.featuredText}>
            <span className={styles.featuredMeta}>
              Latest · <time dateTime={latest.date}>{formatDate(latest.date)}</time>
            </span>
            <h3 className={styles.featuredTitle}>{latest.title}</h3>
            <p className={styles.featuredExcerpt}>{latest.excerpt}</p>
            <span className={styles.readMore} aria-hidden="true">
              Read the article →
            </span>
          </span>
        </a>

        <ul className={styles.grid}>
          {rest.map((p) => (
            <li key={p.slug}>
              <ArticleCard post={p} />
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className={styles.section} aria-labelledby="projects-title">
        <div className={styles.sectionHead}>
          <h2 id="projects-title" className={styles.sectionTitle}>
            Projects
          </h2>
          <p className={styles.count}>{projects.length} projects</p>
        </div>
        <ul className={styles.grid}>
          {projects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </section>

      <ApproachPanel id="design" a={approach.design} />
      <ApproachPanel id="marketing" a={approach.marketing} />

      <div className={styles.cta}>
        <ClosingCta />
      </div>
    </Layout>
  );
}

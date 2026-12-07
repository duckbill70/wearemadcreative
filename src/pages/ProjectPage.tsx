import { Layout } from '../components/Layout';
import { PageIntro } from '../components/PageIntro';
import { ProjectCard } from '../components/Cards';
import { Picture } from '../components/Picture';
import { ClosingCta } from '../components/ClosingCta';
import { coverOf, projects, type Project } from '../content/journal';
import { links } from '../links';
import styles from './ProjectPage.module.css';

export function ProjectPage({ project }: { project: Project }) {
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];
  const cover = coverOf(project);
  const gallery = project.images.filter((img) => img !== cover);

  return (
    <Layout current="work">
      <article>
        <PageIntro back={{ href: links.projects, label: 'All projects' }} label="Project" title={project.name}>
          <p>{project.services}</p>
        </PageIntro>

        <div className={styles.cover}>
          <Picture img={cover} sizes="(max-width: 1199px) 100vw, 1296px" className={styles.coverImg} eager />
        </div>

        <div className={styles.body}>
          <div className={styles.text}>
            {project.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {(project.website || project.credit) && (
            <aside className={styles.aside} aria-label="Project links">
              {project.website && (
                <a className={styles.visit} href={project.website} rel="noopener">
                  Visit the website <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.credit && (
                <p className={styles.credit}>
                  {project.credit.text} <a href={project.credit.url}>{project.credit.name}</a>
                </p>
              )}
            </aside>
          )}
        </div>

        {gallery.length > 0 && (
          <ul className={styles.gallery} aria-label={`More from the ${project.name} project`}>
            {gallery.map((img) => (
              <li key={img.src}>
                <Picture img={img} sizes="(max-width: 767px) 100vw, 640px" className={styles.galleryImg} />
              </li>
            ))}
          </ul>
        )}
      </article>

      <section className={styles.next} aria-labelledby="next-title">
        <h2 id="next-title" className={styles.nextTitle}>
          Next project
        </h2>
        <div className={styles.nextCard}>
          <ProjectCard project={next} />
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}

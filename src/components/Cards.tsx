import { coverOf, formatDate, type Post, type Project } from '../content/journal';
import { links } from '../links';
import { Picture } from './Picture';
import styles from './Cards.module.css';

const CARD_SIZES = '(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 420px';

type Heading = 'h2' | 'h3';

export function ArticleCard({ post, as: H = 'h3' }: { post: Post; as?: Heading }) {
  return (
    <a className={styles.card} href={links.article(post.slug)}>
      <span className={`${styles.media} ${styles.wide}`}>
        {post.cover && <Picture img={post.cover} sizes={CARD_SIZES} alt="" className={styles.img} />}
      </span>
      <span className={styles.meta}>
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
      </span>
      <H className={styles.title}>{post.title}</H>
      <p className={styles.excerpt}>{post.excerpt}</p>
    </a>
  );
}

export function ProjectCard({ project, as: H = 'h3' }: { project: Project; as?: Heading }) {
  return (
    <a className={styles.card} href={links.project(project.slug)}>
      <span className={styles.media}>
        <Picture img={coverOf(project)} sizes={CARD_SIZES} alt="" className={styles.img} />
      </span>
      <H className={styles.title}>{project.name}</H>
      <p className={styles.excerpt}>{project.services}</p>
    </a>
  );
}

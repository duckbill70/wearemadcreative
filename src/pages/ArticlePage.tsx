import { Layout } from '../components/Layout';
import { PageIntro } from '../components/PageIntro';
import { ArticleCard } from '../components/Cards';
import { Picture } from '../components/Picture';
import { ClosingCta } from '../components/ClosingCta';
import { formatDate, postHtml, posts, type Post } from '../content/journal';
import { links } from '../links';
import styles from './ArticlePage.module.css';

/** The next three articles after this one (wrapping round), for "More from the journal". */
function moreAfter(post: Post) {
  const i = posts.findIndex((p) => p.slug === post.slug);
  return [1, 2, 3].map((n) => posts[(i + n) % posts.length]);
}

export function ArticlePage({ post }: { post: Post }) {
  return (
    <Layout current="journal">
      <article>
        <PageIntro
          back={{ href: links.journal, label: 'Journal' }}
          label={
            <>
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
            </>
          }
          title={post.title}
        />
        {post.cover && (
          <div className={styles.cover}>
            <Picture img={post.cover} sizes="(max-width: 1199px) 100vw, 1100px" alt="" className={styles.coverImg} eager />
          </div>
        )}
        {/* Sanitised at import (scripts/import-content.mjs) to a small set of formatting tags. */}
        <div className={styles.prose} dangerouslySetInnerHTML={{ __html: postHtml(post) }} />
      </article>

      <section className={styles.more} aria-labelledby="more-title">
        <h2 id="more-title" className={styles.moreTitle}>
          More from the journal
        </h2>
        <ul className={styles.moreGrid}>
          {moreAfter(post).map((p) => (
            <li key={p.slug}>
              <ArticleCard post={p} />
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </Layout>
  );
}

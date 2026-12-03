import styles from './Testimonials.module.css';

const QUOTES = [
  {
    quote:
      'Lucy understood our business needs from the off and rolled with it from there. Our Facebook and Instagram platforms are now booming!',
    client: 'Mount Ephraim Gardens',
    services: 'Social media, hosting & SEO',
  },
  {
    quote:
      'They listened to us and took our whole business ethos into consideration when building the site and expanding the brand.',
    client: 'Joe’s Bows',
    services: 'Website, brand & social',
  },
];

export function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="section-label">
        What clients say
      </h2>
      <div className={styles.grid}>
        {QUOTES.map((q) => (
          <figure key={q.client} className={styles.card}>
            <blockquote className={styles.quote}>“{q.quote}”</blockquote>
            <figcaption className={styles.caption}>
              <strong>{q.client}</strong> · {q.services}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

import { Layout } from '../components/Layout';
import { PageIntro } from '../components/PageIntro';
import { Picture } from '../components/Picture';
import { ClosingCta } from '../components/ClosingCta';
import aboutData from '../content/about.json';
import type { Img } from '../content/projects';
import { links } from '../links';
import styles from './AboutPage.module.css';

const photos = aboutData.about as { lucy: Img; andrew: Img };

// Every figure here comes from the old About, About Lucy and project pages.
const PROOF = [
  { figure: '2017', text: 'Lucy took over madcreative and has led the studio ever since.' },
  { figure: '40+', text: 'free mentoring sessions for business owners through Digital Boost.' },
  { figure: '400+', text: 'products from 50 local sellers on Faversham Unlisted, the marketplace we built in lockdown.' },
  { figure: '30 yrs', text: 'of digital transformation and technology leadership on the team.' },
];

const CLIENTS = [
  { sector: 'Museums & heritage', name: 'Royal Engineers Museum', slug: 'royal-engineers' },
  { sector: 'Health', name: 'NHS Kent and Medway Partnership Trust', slug: 'kmpt' },
  { sector: 'Gardens & visitor attractions', name: 'Mount Ephraim Gardens', slug: 'mount-ephraim' },
  { sector: 'Pet care', name: 'Butterstone Pet Boarding', slug: 'butterstone-pet-boarding' },
  { sector: 'Outdoor experiences', name: 'Joe’s Bows', slug: 'joes-bows' },
  { sector: 'Horticultural trade', name: 'Amethyst Horticulture', slug: 'amethyst-horticulture' },
  { sector: 'Landscaping', name: 'Admire Landscapes', slug: 'admire-landscapes' },
  { sector: 'Education & coaching', name: 'A C English Coaching', slug: 'a-c-english-coaching' },
  { sector: 'Business consultancy', name: 'Neil Poynter', slug: 'neil-poynter' },
  { sector: 'International marketing', name: 'be.spoke strategies', slug: 'be-spoke-strategies' },
  { sector: 'Local retail', name: 'Faversham Unlisted', slug: 'faversham-unlisted' },
];

const ORBS = ['teal', 'pink', 'gold', 'lavender', 'green'];

const DISCIPLINES = [
  {
    title: 'Strategy & marketing',
    body: 'Plans for social, email and content that keep your business in front of the right people.',
  },
  { title: 'Design & illustration', body: 'Brands, logos, print, exhibitions and illustrated maps.' },
  {
    title: 'Websites & technology',
    body: 'Bespoke, accessible websites, e-commerce, online booking and the systems behind them.',
  },
  { title: 'Photography & video', body: 'Branding shoots and films with photographers and videographers we trust.' },
  { title: 'Mentoring & training', body: 'Workshops, masterclasses and 1:1 sessions, so you can run things yourself.' },
];

export function AboutPage() {
  return (
    <Layout current="about">
      <PageIntro
        label="About"
        title={
          <>
            Small enough to care. <span className="muted">Connected enough to make it happen.</span>
          </>
        }
      >
        <p>
          madcreative is owned and managed by Lucy with the support of an extremely talented creative team. Customer
          satisfaction, quality, and transparency are always at the centre of every project.
        </p>
      </PageIntro>

      <section className={styles.proof} aria-label="madcreative in numbers">
        <ul className={styles.proofList}>
          {PROOF.map((p) => (
            <li key={p.figure}>
              <p className={styles.figure}>{p.figure}</p>
              <p className={styles.figureText}>{p.text}</p>
            </li>
          ))}
        </ul>
        <a className={styles.award} href={links.article('most-enthusiastic-mentor-2025')}>
          <span aria-hidden="true">★ </span>Most Enthusiastic Mentor 2025 · Digital Boost
        </a>
      </section>

      <section className={styles.section} aria-labelledby="clients-title">
        <p className="section-label">Who we work with</p>
        <h2 id="clients-title" className={styles.centredTitle}>
          From museums to the NHS, kennels to consultancies.
        </h2>
        <ul className={styles.clients}>
          {CLIENTS.map((c, i) => (
            <li key={c.slug}>
              <a className={styles.client} href={links.project(c.slug)}>
                <span
                  className={styles.clientOrb}
                  style={{ background: `var(--mc-orb-${ORBS[i % ORBS.length]})` }}
                  aria-hidden="true"
                />
                <span className={styles.clientSector}>{c.sector}</span>
                <span className={styles.clientName}>{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.team} aria-labelledby="team-title">
        <div className={styles.teamIntro}>
          <p className={styles.darkLabel}>How we work</p>
          <h2 id="team-title" className={styles.teamTitle}>
            One point of contact. A whole team behind it.
          </h2>
          <p className={styles.teamBody}>
            Lucy leads every project personally. Around her, we bring together the specialists each brief needs, from
            our creative team and trusted partners, so you get big-agency thinking without the big-agency overheads.
          </p>
        </div>
        <ul className={styles.disciplines}>
          {DISCIPLINES.map((d, i) => (
            <li key={d.title} className={styles.discipline}>
              <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.disciplineTitle}>{d.title}</h3>
              <p className={styles.disciplineBody}>{d.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.statement} aria-labelledby="statement-title">
        <div className={styles.statementOrb} aria-hidden="true" />
        <h2 id="statement-title" className={styles.statementTitle}>
          If you’re searching for an agency with a table tennis table, an espresso machine, and floor-to-ceiling glass
          panels – <span className="muted">we’re not it.</span>
        </h2>
        <p className={styles.statementBody}>
          If you want a personable approach with a no jargon policy that provides experience in successfully delivering
          projects, please get in contact.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="people-title">
        <p className="section-label">Leadership</p>
        <h2 id="people-title" className={styles.centredTitle}>
          The people you’ll talk to.
        </h2>
        <div className={styles.people}>
          <article id="lucy" className={styles.person} aria-labelledby="lucy-name">
            <Picture img={photos.lucy} sizes="(max-width: 767px) 100vw, 260px" className={styles.photo} />
            <div className={styles.personText}>
              <h3 id="lucy-name" className={styles.personName}>
                Lucy <span className={styles.role}>Director</span>
              </h3>
              <p>
                Lucy has an abundance of drive and creativity that she expertly uses to support business owners in
                navigating the digital landscape.
              </p>
              <p>
                Sharing a diverse and varied work background in business banking supporting entrepreneurs, digital
                marketing, hospitality, retail, leisure, and the food industry, presents a host of ideas and solutions
                that work.
              </p>
              <p>
                An appreciation and understanding of both design and technology to improve sales opportunities and
                customer pathways have ensured the successful completion of multiple projects and an upturn in clients’
                sales revenue.
              </p>
              <details className={styles.story}>
                <summary>Read Lucy’s story</summary>
                <p>
                  Lucy grew up in the UK, Africa and Hong Kong, experiencing a diverse pace of life and cultures. Moving
                  to Hong Kong at 12 was exciting, and fast-moving and ignited her interest in business, travel and
                  international cuisine. Her early career was spent in the hospitality industry, ranging from assisting
                  Prue Leith, to working on private mega yachts around the world, managing dining rooms for Sir James
                  Ogilvy at Foreign and Colonial, designing food for Marks and Spencer and running her own
                  ‘<em>social</em>-inspired’ café.
                </p>
                <p>
                  … that was in the days before <em>social</em> became social media. Lucy took over madcreative in June
                  2017 after working as a business consultant and ten years at Faversham Business Partnership, where she
                  developed a 1500-page website/directory for over 200 local businesses. Her remit was to promote the
                  area and help businesses get online at a time when websites were seen as a luxury rather than an
                  essential marketing tool. Social media was in its early stages and promotional techniques relied upon
                  local papers, radio airtime, and promotional stands at events. Her fascination with the internet grew
                  apace with changing technology and she continues to help business owners maximise their online
                  presence and successfully navigate today’s digital channels to succeed in getting their message across
                  on all platforms.
                </p>
                <p>
                  Beginning in May 2023 Lucy spent a year with the London Southeast Enterprise team at NatWest
                  supporting ambitious entrepreneurs and business owners, a welcomed opportunity to be part of a large
                  organisation delivering an ambitious initiative to support SMEs, as the fourth biggest business bank
                  in the UK.
                </p>
                <p>
                  In 2024 Lucy became a Mentor for Digital Boost, providing free mentorship to business owners. In May
                  2025 she was awarded <strong>Most Enthusiastic Mentor</strong>.
                </p>
                <blockquote>
                  “Without marketing, businesses fail to reach customers and expand. It doesn’t need to be complicated.
                  It must be honest, appealing, and considered. Marketing is a business saying ‘Here I am’ and let’s
                  face it, everyone needs to be reminded and nudged into taking action. I know I do.”
                </blockquote>
              </details>
            </div>
          </article>

          <article id="andrew" className={styles.person} aria-labelledby="andrew-name">
            <Picture img={photos.andrew} sizes="(max-width: 767px) 100vw, 260px" className={styles.photo} />
            <div className={styles.personText}>
              <h3 id="andrew-name" className={styles.personName}>
                Andrew <span className={styles.role}>Consultant</span>
              </h3>
              <p>
                Andrew brings 30 years of consultant experience and expertise in digital transformation and its
                implementation. A well-respected technology leader with extensive knowledge of IT applications and
                infrastructure, service delivery, and the full project lifecycle.
              </p>
              <p>
                His knowledge extends to finance, retail banking, healthcare, and pharmaceuticals, and he is currently
                working for the largest fast-food chain in the world.
              </p>
              <p>
                During lockdown, he taught himself a further five languages; Javascript, PHP, C++, embedded C, and HTML.
              </p>
            </div>
          </article>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}

import { Layout } from '../components/Layout';
import { siteConfig } from '../config';
import { links } from '../links';
import styles from './PrivacyPage.module.css';

const LAST_UPDATED = '3 December 2026';

const { name, email, location } = siteConfig.brand;

export function PrivacyPage() {
  return (
    <Layout onPrivacyPage>
      <article className={styles.page}>
        <header className={styles.intro}>
          <p className="section-label">Legal</p>
          <h1 className={styles.title}>Privacy policy</h1>
          <p className={styles.lede}>
            We keep this simple: we only collect what we need to talk to you and do great work for you, we never sell
            it, and this website doesn’t use cookies.
          </p>
          <p className={styles.updated}>Last updated {LAST_UPDATED}</p>
        </header>

        <div className={styles.body}>
          <section aria-labelledby="who-we-are">
            <h2 id="who-we-are">Who we are</h2>
            <p>
              {name} is a creative studio based in {location}, UK. We’re the data controller for the personal
              information described in this policy, which means we decide how it’s used and we’re responsible for
              looking after it.
            </p>
            <p>
              If you have any questions about this policy or your information, email us at{' '}
              <a href={links.email}>{email}</a>.
            </p>
          </section>

          <section aria-labelledby="what-we-collect">
            <h2 id="what-we-collect">What we collect</h2>
            <h3>When you get in touch</h3>
            <p>
              If you email us or book a discovery call, we receive your name, email address and anything you choose to
              tell us about you and your business.
            </p>
            <h3>When you work with us</h3>
            <p>
              If you become a client, we also keep your contact and billing details, the content and materials you
              share with us for your project, and a record of our work and correspondence together.
            </p>
            <h3>When you visit this website</h3>
            <p>
              We use Cloudflare Web Analytics to count visits and see which pages are useful. It’s cookieless: it
              doesn’t store anything on your device, doesn’t track you across other websites and doesn’t identify you.
            </p>
            <p>
              Our website is hosted by Cloudflare, which, like any web host, briefly processes technical information
              such as your IP address and browser type so it can deliver pages to you and protect the site from abuse.
            </p>
          </section>

          <section aria-labelledby="cookies">
            <h2 id="cookies">Cookies</h2>
            <p>
              This website doesn’t set any cookies, so there’s nothing to accept or decline. Our fonts are hosted on
              our own site rather than loaded from a third party.
            </p>
          </section>

          <section aria-labelledby="how-we-use-it">
            <h2 id="how-we-use-it">How we use your information</h2>
            <p>UK data protection law requires us to have a lawful basis for using your information. Ours are:</p>
            <ul>
              <li>
                <strong>Legitimate interests</strong>, to reply to your enquiry, arrange a discovery call and run our
                website securely.
              </li>
              <li>
                <strong>Contract</strong>, to plan, deliver and support the work you’ve asked us to do, and to
                invoice you for it.
              </li>
              <li>
                <strong>Legal obligation</strong>, to keep the financial records the law requires.
              </li>
              <li>
                <strong>Consent</strong>, for anything else we ask your permission for, such as featuring your project
                or testimonial on our website. You can withdraw consent at any time.
              </li>
            </ul>
            <p>We won’t add you to a mailing list or send you marketing unless you’ve asked us to.</p>
          </section>

          <section aria-labelledby="sharing">
            <h2 id="sharing">Who we share it with</h2>
            <p>
              We never sell your information. We only share it with trusted suppliers who help us run the studio, such
              as our website host (Cloudflare), our email provider and our accountant, and only as much as they need to
              do their job. They’re required to keep it secure and use it only on our instructions.
            </p>
            <p>
              Some of these suppliers may process information outside the UK. Where they do, we make sure appropriate
              safeguards are in place, as UK data protection law requires.
            </p>
          </section>

          <section aria-labelledby="retention">
            <h2 id="retention">How long we keep it</h2>
            <p>
              We keep enquiries for as long as we need them to deal with your request. If you become a client, we keep
              project and financial records for as long as the law requires (usually six years for accounting
              records), then delete them securely.
            </p>
          </section>

          <section aria-labelledby="your-rights">
            <h2 id="your-rights">Your rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>ask for a copy of the information we hold about you</li>
              <li>ask us to correct anything that’s wrong or incomplete</li>
              <li>ask us to delete your information</li>
              <li>object to, or ask us to restrict, how we use it</li>
              <li>ask us to transfer it to you or another organisation</li>
              <li>withdraw your consent, where we rely on it</li>
            </ul>
            <p>
              To use any of these rights, email <a href={links.email}>{email}</a>. We’ll reply within one month and
              there’s no charge.
            </p>
            <p>
              If you’re unhappy with how we’ve handled your information, please tell us first so we can put it right.
              You can also complain to the Information Commissioner’s Office at{' '}
              <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>.
            </p>
          </section>

          <section aria-labelledby="changes">
            <h2 id="changes">Changes to this policy</h2>
            <p>
              We’ll update this page if anything changes, and the date at the top will always show when it was last
              revised.
            </p>
          </section>
        </div>
      </article>
    </Layout>
  );
}

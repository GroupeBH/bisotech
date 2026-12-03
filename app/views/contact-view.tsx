import { contactDetails, type Locale } from "../components/i18n";
import { ChevronIcon } from "../components/icons";
import { getContent } from "../content";
import PageHero from "./page-hero";
import styles from "./views.module.css";

export default function ContactView({ locale }: { locale: Locale }) {
  const { contact } = getContent(locale);

  return (
    <main id="content" tabIndex={-1}>
      <PageHero
        kicker={contact.kicker}
        title={contact.title}
        lead={contact.lead}
      />
      <section className={`${styles.container} ${styles.afterHero} ${styles.contactGrid}`}>
        <div>
          <h2>{contact.topicsTitle}</h2>
          <ul className={styles.topics}>
            {contact.topics.map((topic) => (
              <li key={topic}>
                <a
                  className={styles.topic}
                  href={`mailto:${contactDetails.email}?subject=${encodeURIComponent(topic)}`}
                >
                  {topic}
                  <ChevronIcon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{contact.directTitle}</h2>
          <dl className={styles.details}>
            <div>
              <dt>{contact.email}</dt>
              <dd>
                <a href={`mailto:${contactDetails.email}`}>
                  {contactDetails.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>{contact.phone}</dt>
              <dd>
                <a href={contactDetails.phoneHref}>
                  {contactDetails.phoneLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt>{contact.address}</dt>
              <dd>{contact.addressValue}</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import SiteFrame from "../../components/site-frame";
import styles from "../../page.module.css";

const investorFeatures = [
  "Secure member area with controlled access",
  "Investor document space: pitch deck and 36-month cash-flow projections",
  "Guided online subscription",
  "Automatic shareholder agreement generation in PDF",
  "Automatic investment contract generation in PDF",
  "Integrated electronic signature",
];

export default function InvestorSpaceEnPage() {
  return (
    <SiteFrame locale="en" currentPage="investors">
      <main>
        <section className={styles.innerHero}>
          <p className={styles.kicker}>Investor Space</p>
          <h1 className={styles.innerTitle}>
            Invest in the Bisotech ecosystem through a secure and smooth journey.
          </h1>
          <p className={styles.innerLead}>
            This interface gives quick visibility on financial information and
            accelerates legal execution.
          </p>
        </section>

        <section className={styles.sectionInvest}>
          <div className={styles.investLayout}>
            <ul className={styles.featureList}>
              {investorFeatures.map((feature, index) => (
                <li key={feature} style={{ animationDelay: `${120 + index * 60}ms` }}>
                  {feature}
                </li>
              ))}
            </ul>

            <ol className={styles.flowList}>
              <li>
                <span>01</span>
                <div>
                  <h3>Registration and verification</h3>
                  <p>Profile validation and investor access activation.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Document-space review</h3>
                  <p>Pitch deck and 36-month treasury projections.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Subscription and signature</h3>
                  <p>PDF legal acts generation and electronic signature.</p>
                </div>
              </li>
            </ol>
          </div>

          <div className={styles.finalCta}>
            <p>Restricted access</p>
            <h2>Request your investor account opening.</h2>
            <div className={styles.heroActions}>
              <Link href="/en/contact" className={styles.primaryBtn}>
                Request access
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}


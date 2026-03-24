"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./cookie-consent.module.css";

type Consent = "all" | "essential";

type CookieConsentProps = {
  initialConsent: Consent | null;
};

function persistConsent(value: Consent) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `bisotec_cookie_consent=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
  document.cookie = `bisotec_analytics=${value === "all" ? "enabled" : "disabled"}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
}

export default function CookieConsent({ initialConsent }: CookieConsentProps) {
  const [consent, setConsent] = useState<Consent | null>(initialConsent);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");

  useEffect(() => {
    if (consent !== null) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 20000);

    return () => window.clearTimeout(timer);
  }, [consent]);

  const handleConsent = (value: Consent) => {
    persistConsent(value);
    setConsent(value);
    setIsOpen(false);
  };

  if (consent !== null || !isOpen) {
    return null;
  }

  const reasons = isEnglish
    ? [
        "Keep sessions secure and protect access to member areas.",
        "Remember your preferences such as language and theme.",
        "Measure audience and performance to improve navigation.",
      ]
    : [
        "Securiser les sessions et proteger l acces aux espaces membres.",
        "Memoriser vos preferences, comme la langue et le theme.",
        "Mesurer l audience et la performance pour ameliorer la navigation.",
      ];

  return (
    <div className={styles.overlay}>
      <aside className={styles.modal} role="dialog" aria-modal="true" aria-live="polite">
        <p className={styles.badge}>{isEnglish ? "Privacy control" : "Controle vie privee"}</p>
        <h2 className={styles.title}>
          {isEnglish ? "Your cookie preferences" : "Vos preferences cookies"}
        </h2>
        <p className={styles.description}>
          {isEnglish
            ? "To improve your experience, we use essential cookies and, with your permission, analytics cookies."
            : "Pour ameliorer votre experience, nous utilisons des cookies essentiels et, avec votre accord, des cookies analytiques."}
        </p>
        <p className={styles.reasonTitle}>
          {isEnglish ? "Why we collect cookies:" : "Pourquoi nous collectons des cookies :"}
        </p>
        <ul className={styles.reasonList}>
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          <button type="button" onClick={() => handleConsent("all")}>
            {isEnglish ? "Accept all" : "Accepter tout"}
          </button>
          <button type="button" onClick={() => handleConsent("essential")}>
            {isEnglish ? "Essential only" : "Essentiels uniquement"}
          </button>
        </div>
      </aside>
    </div>
  );
}

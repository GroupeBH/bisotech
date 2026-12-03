"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocaleFromPath, getPagePath } from "./i18n";
import styles from "./cookie-consent.module.css";

export const OPEN_CONSENT_EVENT = "bisotech:open-consent";

type Consent = "all" | "essential";

type CookieConsentProps = {
  initialConsent: Consent | null;
};

const texts = {
  fr: {
    title: "Vos préférences cookies",
    description:
      "Des cookies essentiels sécurisent les sessions et mémorisent vos préférences. Avec votre accord, des cookies analytiques mesurent l’audience pour améliorer la navigation.",
    more: "En savoir plus",
    all: "Accepter tout",
    essential: "Essentiels uniquement",
  },
  en: {
    title: "Your cookie preferences",
    description:
      "Essential cookies secure sessions and remember your preferences. With your permission, analytics cookies measure audience to improve navigation.",
    more: "Learn more",
    all: "Accept all",
    essential: "Essential only",
  },
};

function persistConsent(value: Consent) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `bisotec_cookie_consent=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
  document.cookie = `bisotec_analytics=${value === "all" ? "enabled" : "disabled"}; Max-Age=${maxAge}; Path=/; SameSite=Lax`;
}

export default function CookieConsent({ initialConsent }: CookieConsentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const locale = getLocaleFromPath(usePathname());
  const text = texts[locale];

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);

    // Let the first screen settle before asking.
    const timer =
      initialConsent === null ? window.setTimeout(open, 4000) : undefined;

    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, open);
      window.clearTimeout(timer);
    };
  }, [initialConsent]);

  const handleConsent = (value: Consent) => {
    persistConsent(value);
    setIsOpen(false);
  };

  return (
    <aside
      className={styles.card}
      data-open={isOpen}
      lang={locale}
      aria-labelledby="cookie-title"
    >
      <h2 id="cookie-title">{text.title}</h2>
      <p>
        {text.description}{" "}
        <Link href={getPagePath(locale, "cookies")}>{text.more}</Link>
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={() => handleConsent("essential")}>
          {text.essential}
        </button>
        <button type="button" onClick={() => handleConsent("all")}>
          {text.all}
        </button>
      </div>
    </aside>
  );
}

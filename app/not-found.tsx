"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocaleFromPath, getPagePath } from "./components/i18n";
import PageHero from "./views/page-hero";
import styles from "./views/views.module.css";

const texts = {
  fr: {
    kicker: "Erreur 404",
    title: "Cette page n’existe pas.",
    lead: "Le lien est peut-être ancien ou l’adresse incomplète.",
    home: "Revenir à l’accueil",
  },
  en: {
    kicker: "Error 404",
    title: "This page does not exist.",
    lead: "The link may be outdated or the address incomplete.",
    home: "Back to home",
  },
};

export default function NotFound() {
  const locale = getLocaleFromPath(usePathname());
  const text = texts[locale];

  return (
    <main id="content" tabIndex={-1}>
      <PageHero
        kicker={text.kicker}
        title={text.title}
        lead={text.lead}
        actions={
          <Link href={getPagePath(locale, "home")} className={styles.primaryBtn}>
            {text.home}
          </Link>
        }
      />
    </main>
  );
}

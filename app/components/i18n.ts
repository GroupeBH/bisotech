export type Locale = "fr" | "en";

export type PageKey =
  | "home"
  | "about"
  | "hub"
  | "investors"
  | "roadmap"
  | "contact"
  | "cookies";

export const pagePaths: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: "/",
    about: "/a-propos",
    hub: "/startup-hub",
    investors: "/espace-investisseurs",
    roadmap: "/roadmap",
    contact: "/contact",
    cookies: "/cookies",
  },
  en: {
    home: "/en",
    about: "/en/about",
    hub: "/en/startup-hub",
    investors: "/en/investor-space",
    roadmap: "/en/roadmap",
    contact: "/en/contact",
    cookies: "/en/cookies",
  },
};

export function getPagePath(locale: Locale, page: PageKey): string {
  return pagePaths[locale][page];
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** Returns null when the URL is not one of the site pages (404). */
export function getPageFromPath(pathname: string): PageKey | null {
  const paths = pagePaths[getLocaleFromPath(pathname)];
  const match = (Object.keys(paths) as PageKey[]).find(
    (page) => paths[page] === pathname,
  );
  return match ?? null;
}

export const contactDetails = {
  email: "contact@bisotech.org",
  phoneHref: "tel:+243970000000",
  phoneLabel: "+243 97 000 0000",
};

const chromeLabels = {
  fr: {
    nav: [
      { page: "about" as const, label: "À propos" },
      { page: "hub" as const, label: "Startup Hub" },
      { page: "investors" as const, label: "Espace investisseurs" },
      { page: "roadmap" as const, label: "Feuille de route" },
      { page: "contact" as const, label: "Contact" },
    ],
    cta: "Documents investisseurs",
    skip: "Aller au contenu",
    home: "Bisotech, accueil",
    mainNav: "Navigation principale",
    languages: "Choix de la langue",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toLight: "Activer le thème clair",
    toDark: "Activer le thème sombre",
    footer: {
      description:
        "Laboratoire de développement et de tests numériques, orienté impact communautaire et expansion internationale.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      complianceTitle: "Conformité",
      cookies: "Politique cookies",
      infoRequest: "Demande d’information",
      rights: "© 2026 Bisotech. Tous droits réservés.",
      platform: "Plateforme digitale v2.0",
      city: "Kinshasa, RDC",
    },
  },
  en: {
    nav: [
      { page: "about" as const, label: "About" },
      { page: "hub" as const, label: "Startup Hub" },
      { page: "investors" as const, label: "Investor Space" },
      { page: "roadmap" as const, label: "Roadmap" },
      { page: "contact" as const, label: "Contact" },
    ],
    cta: "Investor documents",
    skip: "Skip to content",
    home: "Bisotech, home",
    mainNav: "Main navigation",
    languages: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    footer: {
      description:
        "Digital development and testing lab focused on community impact and international scale.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      complianceTitle: "Compliance",
      cookies: "Cookie policy",
      infoRequest: "Request information",
      rights: "© 2026 Bisotech. All rights reserved.",
      platform: "Digital platform v2.0",
      city: "Kinshasa, DRC",
    },
  },
};

export function getChromeLabels(locale: Locale) {
  return chromeLabels[locale];
}

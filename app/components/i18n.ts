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

export function getHeaderLabels(locale: Locale) {
  if (locale === "en") {
    return {
      nav: [
        { page: "home" as const, label: "Home" },
        { page: "about" as const, label: "About" },
        { page: "hub" as const, label: "Startup Hub" },
        { page: "investors" as const, label: "Investor Space" },
        { page: "roadmap" as const, label: "Roadmap" },
        { page: "contact" as const, label: "Contact" },
      ],
      cta: "Investor Documents",
    };
  }

  return {
    nav: [
      { page: "home" as const, label: "Accueil" },
      { page: "about" as const, label: "A propos" },
      { page: "hub" as const, label: "Startup Hub" },
      { page: "investors" as const, label: "Espace investisseurs" },
      { page: "roadmap" as const, label: "Feuille de route" },
      { page: "contact" as const, label: "Contact" },
    ],
    cta: "Documents investisseurs",
  };
}

export function getFooterLabels(locale: Locale) {
  if (locale === "en") {
    return {
      description:
        "Digital development and testing lab focused on community impact and international scale.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      complianceTitle: "Compliance",
      cookiesLabel: "Cookie Policy",
      infoRequestLabel: "Request Information",
      rights: "© 2026 Bisotech. All rights reserved.",
      platform: "Digital platform v2.0",
      city: "Kinshasa, DRC",
    };
  }

  return {
    description:
      "Laboratoire de developpement et de tests numeriques, oriente impact communautaire et expansion internationale.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    complianceTitle: "Conformite",
    cookiesLabel: "Politique cookies",
    infoRequestLabel: "Demande d information",
    rights: "© 2026 Bisotech. Tous droits reserves.",
    platform: "Plateforme digitale v2.0",
    city: "Kinshasa, RDC",
  };
}


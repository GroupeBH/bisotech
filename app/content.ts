import type { Locale } from "./components/i18n";

export type StartupStage = "ideation" | "beta" | "live";

export type Startup = {
  slug: string;
  name: string;
  focus: string;
  stage: StartupStage;
  platform: string;
  availability: string;
};

export type Step = { title: string; detail: string };
export type Phase = { slot: string; title: string; detail: string };
export type Definition = { term: string; detail: string };
export type RingValue = { value: string; scale?: string; label: string };
export type RingData = Record<"impact" | "startups" | "cash", RingValue>;
export type PageMeta = { title: string; description: string };

type SiteContent = {
  stages: Record<StartupStage, string>;
  startups: Startup[];
  steps: Step[];
  phases: Phase[];
  home: {
    meta: PageMeta;
    kicker: string;
    title: [string, string];
    lead: string;
    primary: string;
    secondary: string;
    assurances: string[];
    rings: RingData;
    hub: { label: string; title: string; lead: string; link: string };
    invest: {
      label: string;
      title: string;
      lead: string;
      features: string[];
      link: string;
    };
    roadmap: { label: string; title: string; link: string };
    cta: { lead: string; title: string; primary: string; secondary: string };
  };
  about: {
    meta: PageMeta;
    kicker: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    rows: Definition[];
  };
  hub: {
    meta: PageMeta;
    kicker: string;
    title: string;
    lead: string;
    platform: string;
    availability: string;
  };
  investors: {
    meta: PageMeta;
    kicker: string;
    title: string;
    lead: string;
    stepsTitle: string;
    featuresTitle: string;
    features: string[];
    sheet: { title: string; signature: string };
    cta: { lead: string; title: string; primary: string };
  };
  roadmap: { meta: PageMeta; kicker: string; title: string; lead: string };
  contact: {
    meta: PageMeta;
    kicker: string;
    title: string;
    lead: string;
    topicsTitle: string;
    topics: string[];
    directTitle: string;
    email: string;
    phone: string;
    address: string;
    addressValue: string;
  };
  cookies: {
    meta: PageMeta;
    kicker: string;
    title: string;
    lead: string;
    rows: Definition[];
    manage: string;
  };
};

const fr: SiteContent = {
  stages: { ideation: "Idéation", beta: "Bêta-test", live: "En ligne" },
  startups: [
    {
      slug: "zwanga",
      name: "Zwanga",
      focus: "Super app services, paiement et commerce local",
      stage: "live",
      platform: "Android",
      availability: "En production, disponible sur le Play Store",
    },
    {
      slug: "kutana",
      name: "Kutana",
      focus: "Plateforme communautaire et mise en relation locale",
      stage: "beta",
      platform: "Android",
      availability: "Test fermé sur Google Play",
    },
    {
      slug: "nzumbu",
      name: "Nzumbu",
      focus: "Gestion de collectes et suivi terrain pour organisations",
      stage: "beta",
      platform: "Web",
      availability: "MVP opérationnel, validation terrain en cours",
    },
    {
      slug: "uty",
      name: "UTY",
      focus: "Application de mobilité urbaine et services à la demande",
      stage: "beta",
      platform: "Android",
      availability: "Test fermé sur Google Play",
    },
  ],
  steps: [
    {
      title: "Inscription et vérification",
      detail:
        "Création du compte, validation du profil et activation de l’accès investisseur.",
    },
    {
      title: "Lecture de l’espace documentaire",
      detail:
        "Pitch Deck, hypothèses et projections de trésorerie sur 36 mois.",
    },
    {
      title: "Souscription et signature",
      detail: "Génération des actes PDF et signature électronique intégrée.",
    },
  ],
  phases: [
    {
      slot: "Semaines 1-2",
      title: "Direction produit et design MVP",
      detail:
        "Architecture visuelle globale et intégration de la page d’accueil.",
    },
    {
      slot: "Semaines 3-4",
      title: "Catalogue des startups",
      detail:
        "Fiches projet, statuts, liens applicatifs et instrumentation analytics.",
    },
    {
      slot: "Semaines 5-6",
      title: "Portail investisseurs",
      detail:
        "Espace documentaire, souscription, génération des actes et signatures.",
    },
    {
      slot: "Semaines 7-8",
      title: "Sécurité et mise en ligne",
      detail:
        "Tests de sécurité, audit de code assisté par IA et lancement officiel.",
    },
  ],
  home: {
    meta: {
      title: "Bisotech | Plateforme digitale",
      description:
        "Hub digital Bisotech : portfolio des start-ups, espace investisseurs et automatisation légale assistée par IA.",
    },
    kicker: "Laboratoire digital, de Kinshasa vers le monde",
    title: [
      "Construire des start-ups utiles.",
      "Rendre l’investissement plus fluide.",
    ],
    lead: "Bisotech conçoit, teste et lance des produits numériques qui répondent à des défis communautaires. La plateforme centralise le portfolio, le suivi d’impact et l’accès investisseurs.",
    primary: "Explorer les 4 startups",
    secondary: "Ouvrir un accès investisseur",
    assurances: [
      "Portail investisseurs sécurisé",
      "Contrats automatisés par IA",
    ],
    rings: {
      impact: { value: "87", scale: "/100", label: "Indice d’impact global" },
      startups: { value: "4", label: "startups" },
      cash: { value: "36", scale: "mois", label: "Projection de trésorerie" },
    },
    hub: {
      label: "Startup Hub",
      title: "Quatre startups, chacune à son stade de maturité.",
      lead: "État, disponibilité et avancement produit se lisent d’un seul regard.",
      link: "Voir le Startup Hub",
    },
    invest: {
      label: "Espace investisseurs",
      title:
        "Un parcours d’investissement clair, juridiquement robuste et rapide.",
      lead: "L’investisseur accède aux informations critiques, souscrit en ligne, puis récupère ses documents signés sans friction.",
      features: [
        "Espace membre sécurisé avec accès contrôlé",
        "Pitch Deck et prévisions de trésorerie sur 36 mois",
        "Souscription en ligne guidée",
        "Génération automatique des contrats en PDF",
        "Signature électronique intégrée",
      ],
      link: "Découvrir l’espace investisseurs",
    },
    roadmap: {
      label: "Exécution en 8 semaines",
      title: "Une trajectoire de livraison orientée impact et time-to-market.",
      link: "Voir la feuille de route",
    },
    cta: {
      lead: "Prêt à rejoindre l’écosystème Bisotech ?",
      title:
        "Accédez au dossier investisseur et suivez la progression des produits.",
      primary: "Demander l’accès aux documents",
      secondary: "Nous contacter",
    },
  },
  about: {
    meta: {
      title: "À propos | Bisotech",
      description:
        "Mission, vision et méthode de Bisotech, laboratoire digital basé à Kinshasa.",
    },
    kicker: "À propos de Bisotech",
    title:
      "Un laboratoire digital qui transforme les besoins communautaires en produits concrets.",
    lead: "Nous combinons produit, engineering et intelligence artificielle pour imaginer, tester et déployer des solutions à fort impact local avec une ambition internationale.",
    primary: "Voir le portfolio",
    secondary: "Parler avec l’équipe",
    rows: [
      {
        term: "Mission",
        detail:
          "Concevoir des produits technologiques qui répondent à des défis communautaires dans la santé, l’éducation, la finance et les services publics.",
      },
      {
        term: "Vision",
        detail:
          "Construire un écosystème de 10+ startups robustes, mesurables et investissables, capables de grandir au-delà du marché local.",
      },
      {
        term: "Méthode",
        detail:
          "Build-test-learn rapide : expérimentation produit, collecte de données terrain, optimisation continue et gouvernance orientée impact.",
      },
    ],
  },
  hub: {
    meta: {
      title: "Startup Hub | Bisotech",
      description:
        "Zwanga, Kutana, Nzumbu et UTY : stade, plateforme et disponibilité des startups Bisotech.",
    },
    kicker: "Startup Hub",
    title: "Le catalogue des startups Bisotech.",
    lead: "Suivez le statut de chaque produit, sa progression et sa disponibilité.",
    platform: "Plateforme",
    availability: "Disponibilité",
  },
  investors: {
    meta: {
      title: "Espace investisseurs | Bisotech",
      description:
        "Un parcours d’investissement sécurisé : espace documentaire, souscription en ligne et signature électronique.",
    },
    kicker: "Espace investisseurs",
    title:
      "Investir dans l’écosystème Bisotech via un parcours sécurisé et fluide.",
    lead: "Une visibilité rapide sur les données financières et une contractualisation accélérée.",
    stepsTitle: "Trois étapes, du profil à la signature",
    featuresTitle: "Ce que l’espace met à votre disposition",
    features: [
      "Espace membre sécurisé avec accès contrôlé",
      "Espace documentaire : Pitch Deck et prévisions de trésorerie sur 36 mois",
      "Souscription en ligne guidée",
      "Génération automatique du pacte d’actionnaires en PDF",
      "Génération automatique du contrat d’investissement en PDF",
      "Signature électronique intégrée",
    ],
    sheet: {
      title: "Contrat d’investissement",
      signature: "Signature électronique",
    },
    cta: {
      lead: "Accès réservé",
      title: "Demandez votre ouverture de compte investisseur.",
      primary: "Demander un accès",
    },
  },
  roadmap: {
    meta: {
      title: "Feuille de route | Bisotech",
      description:
        "Le plan de réalisation de la plateforme Bisotech en 4 phases sur 8 semaines.",
    },
    kicker: "Feuille de route",
    title: "Plan de réalisation de la plateforme sur 8 semaines.",
    lead: "Une exécution en 4 phases pour livrer vite, avec contrôle qualité et sécurité intégrés dès le début.",
  },
  contact: {
    meta: {
      title: "Contact | Bisotech",
      description:
        "Contactez Bisotech pour un partenariat, un investissement ou une collaboration technique.",
    },
    kicker: "Contact",
    title: "Parlons de votre projet et de votre intérêt investisseur.",
    lead: "Notre équipe vous répond rapidement pour les demandes de partenariat, d’investissement ou de collaboration technique.",
    topicsTitle: "Écrivez-nous au sujet de",
    topics: ["Investissement", "Partenariat", "Collaboration technique"],
    directTitle: "Coordonnées",
    email: "Email",
    phone: "Téléphone",
    address: "Adresse",
    addressValue: "Kinshasa, République Démocratique du Congo",
  },
  cookies: {
    meta: {
      title: "Politique cookies | Bisotech",
      description: "Comment Bisotech utilise les cookies et comment les gérer.",
    },
    kicker: "Politique cookies",
    title: "Comment nous utilisons les cookies sur Bisotech.",
    lead: "Les cookies essentiels assurent la sécurité et la stabilité de la plateforme. Avec votre consentement, nous activons également des cookies analytiques pour améliorer l’expérience utilisateur.",
    rows: [
      {
        term: "Essentiels",
        detail:
          "Nécessaires pour la navigation, la sécurité des sessions et le bon fonctionnement des interfaces.",
      },
      {
        term: "Analytiques",
        detail:
          "Activés uniquement avec votre accord pour mesurer l’usage et optimiser les parcours.",
      },
      {
        term: "Gestion du consentement",
        detail:
          "Vous pouvez accepter tous les cookies ou conserver seulement les essentiels, et changer d’avis à tout moment.",
      },
    ],
    manage: "Modifier mes préférences",
  },
};

const en: SiteContent = {
  stages: { ideation: "Ideation", beta: "Beta", live: "Live" },
  startups: [
    {
      slug: "zwanga",
      name: "Zwanga",
      focus: "Super app for services, payments, and local commerce",
      stage: "live",
      platform: "Android",
      availability: "In production, available on the Play Store",
    },
    {
      slug: "kutana",
      name: "Kutana",
      focus: "Community platform and local network matching",
      stage: "beta",
      platform: "Android",
      availability: "Closed testing on Google Play",
    },
    {
      slug: "nzumbu",
      name: "Nzumbu",
      focus: "Field collection and tracking tool for organizations",
      stage: "beta",
      platform: "Web",
      availability: "Operational MVP, field validation in progress",
    },
    {
      slug: "uty",
      name: "UTY",
      focus: "Urban mobility and on-demand service application",
      stage: "beta",
      platform: "Android",
      availability: "Closed testing on Google Play",
    },
  ],
  steps: [
    {
      title: "Registration and verification",
      detail:
        "Account creation, profile validation, and investor access activation.",
    },
    {
      title: "Document-space review",
      detail: "Pitch deck, assumptions, and 36-month cash projections.",
    },
    {
      title: "Subscription and signature",
      detail: "PDF legal documents with integrated electronic signature.",
    },
  ],
  phases: [
    {
      slot: "Weeks 1-2",
      title: "Product direction and MVP design",
      detail: "Global visual architecture and home page implementation.",
    },
    {
      slot: "Weeks 3-4",
      title: "Startup catalog",
      detail:
        "Project sheets, statuses, app links, and analytics instrumentation.",
    },
    {
      slot: "Weeks 5-6",
      title: "Investor portal",
      detail: "Document space, subscription flow, legal acts, and signatures.",
    },
    {
      slot: "Weeks 7-8",
      title: "Security and go-live",
      detail: "Security tests, AI-assisted code audit, and official release.",
    },
  ],
  home: {
    meta: {
      title: "Bisotech | Digital platform",
      description:
        "Bisotech digital hub: startup portfolio, investor space, and AI-assisted legal automation.",
    },
    kicker: "Digital lab, from Kinshasa to global scale",
    title: ["Build useful startups.", "Make investment smoother."],
    lead: "Bisotech designs, tests, and launches digital products that address community challenges. The platform centralizes portfolio visibility, impact tracking, and investor access.",
    primary: "Explore the 4 startups",
    secondary: "Request investor access",
    assurances: ["Secure investor portal", "AI-assisted legal contracts"],
    rings: {
      impact: { value: "87", scale: "/100", label: "Global impact index" },
      startups: { value: "4", label: "startups" },
      cash: { value: "36", scale: "months", label: "Cash projection" },
    },
    hub: {
      label: "Startup Hub",
      title: "Four startups, each at its own stage.",
      lead: "Status, availability, and product progress, readable at a glance.",
      link: "View the Startup Hub",
    },
    invest: {
      label: "Investor Space",
      title: "A clear, legally robust, and fast investment flow.",
      lead: "Investors review critical information, subscribe online, and retrieve signed documents with minimal friction.",
      features: [
        "Secure member area with controlled access",
        "Pitch deck and 36-month cash-flow projections",
        "Guided online subscription",
        "Automatic contract generation in PDF",
        "Integrated electronic signature",
      ],
      link: "Discover the investor space",
    },
    roadmap: {
      label: "8-week execution",
      title: "A delivery path focused on impact and time to market.",
      link: "View the roadmap",
    },
    cta: {
      lead: "Ready to join the Bisotech ecosystem?",
      title: "Access investor documents and track product progress.",
      primary: "Request document access",
      secondary: "Contact us",
    },
  },
  about: {
    meta: {
      title: "About | Bisotech",
      description:
        "Mission, vision, and method of Bisotech, a digital lab based in Kinshasa.",
    },
    kicker: "About Bisotech",
    title: "A digital lab turning community needs into concrete products.",
    lead: "We combine product thinking, engineering, and AI to design, test, and deploy high-impact solutions with international ambition.",
    primary: "View portfolio",
    secondary: "Talk to the team",
    rows: [
      {
        term: "Mission",
        detail:
          "Build technology products that solve community challenges in health, education, finance, and civic services.",
      },
      {
        term: "Vision",
        detail:
          "Grow an ecosystem of 10+ robust and investable startups capable of scaling beyond local markets.",
      },
      {
        term: "Method",
        detail:
          "Fast build-test-learn cycles: product experiments, field data, continuous optimization, and impact-driven governance.",
      },
    ],
  },
  hub: {
    meta: {
      title: "Startup Hub | Bisotech",
      description:
        "Zwanga, Kutana, Nzumbu, and UTY: stage, platform, and availability of Bisotech startups.",
    },
    kicker: "Startup Hub",
    title: "The catalog of Bisotech startups.",
    lead: "Track each product’s status, progress, and availability.",
    platform: "Platform",
    availability: "Availability",
  },
  investors: {
    meta: {
      title: "Investor Space | Bisotech",
      description:
        "A secure investment journey: document space, online subscription, and electronic signature.",
    },
    kicker: "Investor Space",
    title:
      "Invest in the Bisotech ecosystem through a secure and smooth journey.",
    lead: "Quick visibility on financial information and faster legal execution.",
    stepsTitle: "Three steps, from profile to signature",
    featuresTitle: "What the space gives you",
    features: [
      "Secure member area with controlled access",
      "Document space: pitch deck and 36-month cash-flow projections",
      "Guided online subscription",
      "Automatic shareholder agreement generation in PDF",
      "Automatic investment contract generation in PDF",
      "Integrated electronic signature",
    ],
    sheet: {
      title: "Investment contract",
      signature: "Electronic signature",
    },
    cta: {
      lead: "Restricted access",
      title: "Request your investor account opening.",
      primary: "Request access",
    },
  },
  roadmap: {
    meta: {
      title: "Roadmap | Bisotech",
      description:
        "The Bisotech platform delivery plan: 4 phases over 8 weeks.",
    },
    kicker: "Roadmap",
    title: "8-week platform delivery plan.",
    lead: "A 4-phase execution path to ship fast with quality and security built in from day one.",
  },
  contact: {
    meta: {
      title: "Contact | Bisotech",
      description:
        "Contact Bisotech about a partnership, an investment, or a technical collaboration.",
    },
    kicker: "Contact",
    title: "Let’s discuss your project or investor interest.",
    lead: "Our team responds quickly to partnership, investment, and technical collaboration requests.",
    topicsTitle: "Write to us about",
    topics: ["Investment", "Partnership", "Technical collaboration"],
    directTitle: "Contact details",
    email: "Email",
    phone: "Phone",
    address: "Address",
    addressValue: "Kinshasa, Democratic Republic of Congo",
  },
  cookies: {
    meta: {
      title: "Cookie policy | Bisotech",
      description: "How Bisotech uses cookies and how to manage them.",
    },
    kicker: "Cookie policy",
    title: "How we use cookies on Bisotech.",
    lead: "Essential cookies keep the platform secure and stable. With your consent, we also enable analytics cookies to improve user experience.",
    rows: [
      {
        term: "Essential",
        detail:
          "Required for navigation, session security, and core interface functionality.",
      },
      {
        term: "Analytics",
        detail:
          "Enabled only with your consent to measure usage and optimize user journeys.",
      },
      {
        term: "Consent management",
        detail:
          "You can accept all cookies or keep essentials only, and change your mind at any time.",
      },
    ],
    manage: "Change my preferences",
  },
};

const content: Record<Locale, SiteContent> = { fr, en };

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}

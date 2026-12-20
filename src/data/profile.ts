/**
 * ─────────────────────────────────────────────────────────────
 *  TOUT LE CONTENU DU SITE EST ICI.
 *  Chaque texte existe en { fr, en } : TypeScript signale au build
 *  toute traduction manquante. Le site ET le CV PDF sont générés
 *  à partir de ce fichier.
 * ─────────────────────────────────────────────────────────────
 */
import type { ImageMetadata } from "astro";

import creditAgricole from "../assets/logos/credit-agricole.png";
import freelance from "../assets/logos/freelance.jpg";
import charenteMaritime from "../assets/logos/charente-maritime.png";
import isima from "../assets/logos/isima.png";
import steAnne from "../assets/logos/ste-anne.png";

export type Lang = "fr" | "en";
export type L = Record<Lang, string>;

/** Dates au format "AAAA-MM". `end` absent = poste actuel. */
type Month = `${number}-${number}`;

// ── Identité ──────────────────────────────────────────────────

export const profile = {
  name: "Niels Minssen",
  title: {
    fr: "Ingénieur logiciel · IA appliquée",
    en: "Software Engineer · Applied AI",
  } satisfies L,
  intro: {
    fr: "Je conçois des applications métier et j'y intègre l'IA là où elle est fiable et utile. Mon parcours de data scientist me permet de juger ce que valent vraiment les modèles, et de savoir quand ne pas les utiliser.",
    en: "I design business applications and integrate AI where it is reliable and useful. My background as a data scientist lets me judge what models are really worth, and know when not to use them.",
  } satisfies L,
  location: { fr: "Vannes, Bretagne", en: "Vannes, Brittany, France" } satisfies L,
  email: "niels.minssen@gmail.com",
  phone: "+33 6 73 37 39 11",
  links: {
    github: "https://github.com/NielsMinssen",
    linkedin: "https://www.linkedin.com/in/nielsminssen/",
  },
};

// ── Ce que je fais ───────────────────────────────────────────

export const focus: L[] = [
  {
    fr: "Concevoir et développer des applications web métier, de la base de données à l'interface",
    en: "Design and build business web applications, from the database to the interface",
  },
  {
    fr: "Intégrer l'IA générative (LLM, RAG, Mistral AI) dans les applications existantes",
    en: "Integrate generative AI (LLMs, RAG, Mistral AI) into existing applications",
  },
  {
    fr: "Automatiser les processus répétitifs et connecter les outils entre eux",
    en: "Automate repetitive processes and connect tools together",
  },
  {
    fr: "M'appuyer sur la data science quand le besoin l'exige : modèles prédictifs, tableaux de bord",
    en: "Draw on data science when the need calls for it: predictive models, dashboards",
  },
];

export const services: { title: L; description: L }[] = [
  {
    title: { fr: "Applications web sur mesure", en: "Custom web applications" },
    description: {
      fr: "Développer des applications métier modernes (TypeScript, React, Vue.js, Node.js, PHP) pensées pour les équipes qui s'en servent au quotidien.",
      en: "Build modern business applications (TypeScript, React, Vue.js, Node.js, PHP) designed for the teams who use them every day.",
    },
  },
  {
    title: { fr: "Intégration d'IA générative", en: "Generative AI integration" },
    description: {
      fr: "Ajouter des LLM (RAG, Mistral AI) aux applications existantes, au service de cas d'usage concrets et mesurables.",
      en: "Add LLMs (RAG, Mistral AI) to existing applications, for concrete and measurable use cases.",
    },
  },
  {
    title: { fr: "Automatisation de processus", en: "Process automation" },
    description: {
      fr: "Repérer les tâches répétitives et les automatiser, avec ou sans IA, pour libérer du temps.",
      en: "Spot repetitive tasks and automate them, with or without AI, to free up time.",
    },
  },
  {
    title: { fr: "Bases de données & intégration", en: "Databases & integration" },
    description: {
      fr: "Concevoir des bases fiables (PostgreSQL, SQL Server) et des API REST pour connecter les applications entre elles.",
      en: "Design reliable databases (PostgreSQL, SQL Server) and REST APIs to connect applications together.",
    },
  },
  {
    title: { fr: "Data & aide à la décision", en: "Data & decision support" },
    description: {
      fr: "Quand le besoin s'y prête : modèles prédictifs, tableaux de bord, outils de géomarketing.",
      en: "When the need calls for it: predictive models, dashboards, geomarketing tools.",
    },
  },
  {
    title: { fr: "Formation", en: "Training" },
    description: {
      fr: "Transmettre et former aux outils data et IA ; j'ai enseigné le Big Data à des étudiants.",
      en: "Teaching and training on data and AI tools; I have taught Big Data courses to students.",
    },
  },
];

// ── Stack ────────────────────────────────────────────────────
// Regroupée par domaine, dans l'ordre d'affichage (site + CV PDF).

export const stack: { group: L; items: string[] }[] = [
  { group: { fr: "Front-end", en: "Front-end" }, items: ["TypeScript", "JavaScript", "React", "Vue.js", "Nuxt / Next.js", "Tailwind CSS", "HTML / CSS"] },
  { group: { fr: "Back-end & bases de données", en: "Back-end & databases" }, items: ["Node.js", "PHP", "Python", "REST API", "PostgreSQL", "SQL Server"] },
  { group: { fr: "IA & LLM", en: "AI & LLMs" }, items: ["Mistral AI", "LLM", "RAG", "GitHub Copilot", "Mistral Vibe"] },
  { group: { fr: "Outillage & déploiement", en: "Tooling & deployment" }, items: ["Docker", "Git", "GitHub Actions", "GitLab CI", "Linux", "AWS / GCP"] },
  { group: { fr: "Data", en: "Data" }, items: ["Machine learning", "MLflow", "Spark", "Airflow", "R", "MicroStrategy"] },
];

// ── Expérience ───────────────────────────────────────────────

export const experience: {
  role: L;
  company: string;
  logo: ImageMetadata;
  context: L;
  start: Month;
  end?: Month;
  bullets: L[];
}[] = [
  {
    role: { fr: "Data Scientist & Développeur logiciel", en: "Data Scientist & Software Developer" },
    company: "Crédit Agricole du Morbihan",
    logo: creditAgricole,
    context: { fr: "Vannes, Bretagne", en: "Vannes, Brittany" },
    start: "2025-04",
    bullets: [
      {
        fr: "Intégration de Mistral AI dans les solutions métier, dans le cadre du partenariat Crédit Agricole / Mistral",
        en: "Integrating Mistral AI into business solutions as part of the Crédit Agricole / Mistral partnership",
      },
      {
        fr: "Applications internes (PHP, Vue.js, SQL Server), outils de géomarketing avec cartographie Folium et tableaux de bord MicroStrategy",
        en: "Internal applications (PHP, Vue.js, SQL Server), geomarketing tools with Folium mapping and MicroStrategy dashboards",
      },
      {
        fr: "Modèles de scoring et de prédiction (XGBoost, LightGBM, Random Forest) et études statistiques pour éclairer les décisions commerciales",
        en: "Scoring and prediction models (XGBoost, LightGBM, Random Forest) and statistical studies to support business decisions",
      },
    ],
  },
  {
    role: { fr: "Développeur indépendant", en: "Freelance Developer" },
    company: "Freelance",
    logo: freelance,
    context: { fr: "Indépendant", en: "Self-employed" },
    start: "2023-10",
    end: "2025-03",
    bullets: [
      {
        fr: "Outils d'automatisation de processus et intégration d'IA dans les applications clients",
        en: "Process automation tools and AI integration into client applications",
      },
      { fr: "Enseignement de cours de Big Data", en: "Teaching Big Data courses to students" },
    ],
  },
  {
    role: { fr: "Data Scientist / Engineer", en: "Data Scientist / Engineer" },
    company: "Crédit Agricole Centre France",
    logo: creditAgricole,
    context: { fr: "Alternance", en: "Work-study program" },
    start: "2022-09",
    end: "2023-09",
    bullets: [
      {
        fr: "Modèles de machine learning pour détecter l'appétence des clients à un produit (régression logistique, bagging, XGBoost)",
        en: "Machine learning models to detect client propensity to buy a product (logistic regression, bagging, XGBoost)",
      },
      {
        fr: "Application R Shiny pour explorer dynamiquement les caractéristiques des clients",
        en: "R Shiny application to explore client characteristics dynamically",
      },
    ],
  },
  {
    role: { fr: "Data Analyst / Scientist", en: "Data Analyst / Scientist" },
    company: "Département de la Charente-Maritime",
    logo: charenteMaritime,
    context: { fr: "Stage ingénieur · 5 mois", en: "Engineering internship · 5 months" },
    start: "2022-04",
    end: "2022-08",
    bullets: [
      {
        fr: "Règles d'association et cartographie pour comprendre les caractéristiques des populations en placement et informations préoccupantes",
        en: "Association rules and mapping to understand population characteristics in child placement and welfare reports",
      },
      {
        fr: "Modèles prédictifs, NLP et visualisation pour analyser les parcours individuels de placement (Python et R)",
        en: "Predictive models, NLP and visualization to analyze individual placement histories (Python and R)",
      },
    ],
  },
];

// ── Formation & langues ──────────────────────────────────────

export const education: { school: string; logo: ImageMetadata; degree: L; years: string }[] = [
  {
    school: "ISIMA",
    logo: isima,
    degree: { fr: "École d'ingénieurs en informatique", en: "Engineering school in computer science" },
    years: "2020 – 2023",
  },
  {
    school: "Lycée Sainte-Anne",
    logo: steAnne,
    degree: {
      fr: "CPGE · Classe préparatoire aux grandes écoles",
      en: "CPGE · Two-year preparatory program for French grandes écoles",
    },
    years: "2018 – 2020",
  },
];

export const languages: { name: L; level: L }[] = [
  { name: { fr: "Français", en: "French" }, level: { fr: "Langue maternelle", en: "Native" } },
  { name: { fr: "Anglais", en: "English" }, level: { fr: "Courant (C1)", en: "Fluent (C1)" } },
  { name: { fr: "Espagnol", en: "Spanish" }, level: { fr: "Intermédiaire (B1)", en: "Intermediate (B1)" } },
];

// ── Articles ─────────────────────────────────────────────────

export const articles: { title: string; url: string; excerpt: string }[] = [
  {
    title: "SGBD NoSQL, et si vous sautiez le pas ?",
    url: "https://www.awinstall.com/sgbd-nosql-et-si-vous-sautiez-le-pas/",
    excerpt: "Les bases NoSQL sont conçues pour traiter de grands volumes de données non structurées et semi-structurées.",
  },
  {
    title: "Batch, Stream Processing et Lambda Architecture : quelles différences ?",
    url: "https://www.awinstall.com/batch-processing-stream-processing-et-lambda-architecture-quelles-differences/",
    excerpt: "Trois architectures dominent le traitement de données ; chacune répond à des besoins spécifiques.",
  },
  {
    title: "Apache Kafka : fonctionnement de cet outil de traitement de flux",
    url: "https://www.awinstall.com/apache-kafka-fonctionnement-de-cet-outil-de-traitement-de-flux-de-donnees/",
    excerpt: "La plateforme de streaming d'événements distribuée open source de la fondation Apache.",
  },
  {
    title: "Web Scraping avec Python",
    url: "https://www.awinstall.com/web-scraping-avec-python/",
    excerpt: "Beautiful Soup, Requests et les autres bibliothèques Python pour extraire des données du web.",
  },
];

// ── Recherche « Interrogez mon profil » (hero) ───────────────
// Questions proposées en un clic ; le visiteur peut aussi écrire la sienne.

export const searchSuggestions: L[] = [
  { fr: "Quelle IA peux-tu intégrer dans une application ?", en: "What AI can you integrate into an application?" },
  { fr: "Quelles applications as-tu développées ?", en: "What applications have you developed?" },
  { fr: "Comment te contacter ?", en: "How can I contact you?" },
];

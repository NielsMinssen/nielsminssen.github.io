import type { Lang } from "./data/profile";

/** Libellés de l'interface (titres de section, boutons…). */
export const ui = {
  fr: {
    nav: { about: "Profil", services: "Services", experience: "Expérience", education: "Formation", articles: "Articles", contact: "Contact" },
    status: "Actuellement en poste",
    contactMe: "Me contacter",
    focus: "Ce que je fais",
    stack: "Stack technique",
    services: "Services",
    experience: "Expérience",
    education: "Formation",
    languages: "Langues",
    articles: "Articles",
    articlesNote: "Publiés sur awinstall.com",
    contact: "Contact",
    contactText: "Un projet à discuter, ou simplement envie d'échanger ? Ma boîte mail est ouverte.",
    present: "Aujourd'hui",
    theme: "Changer de thème",
    builtWith: "Site statique · Astro",
    updated: "Mis à jour le",
  },
  en: {
    nav: { about: "Profile", services: "Services", experience: "Experience", education: "Education", articles: "Writing", contact: "Contact" },
    status: "Currently employed",
    contactMe: "Get in touch",
    focus: "What I do",
    stack: "Tech stack",
    services: "Services",
    experience: "Experience",
    education: "Education",
    languages: "Languages",
    articles: "Writing",
    articlesNote: "Published on awinstall.com (in French)",
    contact: "Contact",
    contactText: "Want to discuss a project, or just say hi? My inbox is open.",
    present: "Present",
    theme: "Toggle theme",
    builtWith: "Static site · Astro",
    updated: "Updated",
  },
} as const;

export const otherLang = (lang: Lang): Lang => (lang === "fr" ? "en" : "fr");
export const homePath = (lang: Lang) => (lang === "fr" ? "/" : "/en/");

/** "2025-04" → "avr. 2025" / "Apr 2025" */
export function formatMonth(value: string | undefined, lang: Lang): string {
  if (!value) return ui[lang].present;
  const [y, m] = value.split("-").map(Number);
  const s = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(y, m - 1, 1)));
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const formatRange = (start: string, end: string | undefined, lang: Lang) =>
  `${formatMonth(start, lang)} — ${formatMonth(end, lang)}`;

import { translations } from "./translations";
import type { Language } from "../hooks/use-language";

const origin = "https://www.denarixxai.com";
const brand = "DENARIXX Technology";

const pages: Record<string, { titleKey?: string; descriptionKey?: string; description: string }> = {
  "/": { descriptionKey: "hero.subtitle", description: "DENARIXX Technology researches and develops artificial intelligence and builds its own software and AI systems." },
  "/about": { titleKey: "nav.about", descriptionKey: "about.p1", description: "Learn about DENARIXX Technology, our AI research, software development and founder Dennis Charles." },
  "/solutions": { titleKey: "nav.solutions", descriptionKey: "services.subtitle", description: "Explore DENARIXX Technology's AI solutions, web development, automation, product design and technology consulting." },
  "/innovation-lab": { titleKey: "innovation.badge", descriptionKey: "innovation.subtitle", description: "Explore the AI and software concepts in the DENARIXX Technology Innovation Lab, including REMEMO and Vision." },
  "/roadmap": { titleKey: "nav.roadmap", descriptionKey: "roadmap.intro", description: "Discover DENARIXX Technology's research and development directions in AI systems, smart platforms and automation." },
  "/future": { titleKey: "nav.future", descriptionKey: "future.intro", description: "Work with DENARIXX Technology to design and build software, AI tools or automation for your business." },
  "/insights": { titleKey: "nav.insights", descriptionKey: "blog.subtitle", description: "Read insights and research from DENARIXX Technology on artificial intelligence, software and automation." },
  "/contact": { titleKey: "nav.contact", descriptionKey: "contact.subtitle", description: "Contact DENARIXX Technology to discuss your AI, software, website or automation project." },
  "/privacy": { descriptionKey: "seo.privacy.description", titleKey: "footer.privacy", description: "Read the DENARIXX Technology Privacy Policy and learn how personal data is handled." },
  "/terms": { descriptionKey: "seo.terms.description", titleKey: "footer.terms", description: "Read the terms and conditions for the DENARIXX Technology website and services." },
  "/impressum": { descriptionKey: "seo.impressum.description", titleKey: "footer.impressum", description: "Find the legal notice, company responsible person and contact details for DENARIXX Technology." },
  "/cookies": { descriptionKey: "seo.cookies.description", titleKey: "footer.cookies", description: "Learn how DENARIXX Technology uses cookies and similar technologies." },
};

export const sitePaths = Object.keys(pages);

export function getSiteMetadata(pathname: string, language: Language = "en") {
  const path = pathname.replace(/\/$/, "") || "/";
  const page = pages[path] ?? pages["/"];
  const label = page.titleKey && (translations[page.titleKey]?.[language] || translations[page.titleKey]?.en);
  const title = label
    ? `${label} | ${brand}`
    : language === "en"
      ? `${brand} | AI Research & Software Development`
      : `${brand} | ${translations["hero.research"][language] || translations["hero.research"].en} · ${translations["hero.software"][language] || translations["hero.software"].en}`;
  const translatedDescription = language !== "en" && page.descriptionKey
    ? translations[page.descriptionKey]?.[language]
    : undefined;

  const description = translatedDescription || page.description;

  return {
    title,
    description: description.includes(brand) ? description : `${brand} — ${description}`,
    canonical: origin + (pages[path] ? path : "/"),
  };
}

export function applySiteMetadata(path: string, language: Language) {
  const { title, description, canonical } = getSiteMetadata(path, language);
  document.title = title;
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  const metadata = {
    description,
    "og:title": title,
    "og:description": description,
    "og:url": canonical,
    "twitter:title": title,
    "twitter:description": description,
  };
  for (const [key, value] of Object.entries(metadata)) {
    document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.setAttribute("content", value);
  }
}

// All copy and links of the landing page (site mode `landing`) in one place.

export type LandingIcon = "house" | "linkedin" | "calendar" | "arrow-up-right";

export type LandingLink = {
  label: string;
  href: string;
  icon: LandingIcon;
  variant: "primary" | "secondary";
  /** GA4 `link_id` of the outbound click event. */
  trackingId: string;
};

export const landingContent = {
  portrait: {
    src: "/2026-portrait-luka-mint.jpg",
    alt: "Luka Došen, Projektentwicklung und Planung",
  },
  eyebrow: "Hoi, Luka hier",
  // Shown in three lines (CD 2027): each entry of `lines` ends with a break.
  title: {
    lines: ["Ich plane coole", "Projekte mit"],
    accent: "coolen Leuten.",
  },
  intro: {
    before: "Mit ",
    link: { label: "Projecti", href: "https://projecti.ch" },
    after:
      " begleite ich Immobilienentwickler, Investoren und private Bauherren vom ersten Entwicklungskonzept eines Grundstücks bis zur baureifen Planung. Dadurch erreichen sie eine höhere Performance in ihren Bauprojekten.",
  },
  // The primary button comes first (CD 2027).
  links: [
    { label: "Call buchen", href: "https://cal.com/luka-dosen/projecti", icon: "calendar", variant: "primary", trackingId: "call_buchen" },
    { label: "Projecti besuchen", href: "https://projecti.ch", icon: "arrow-up-right", variant: "secondary", trackingId: "projecti_besuchen" },
    { label: "Vernetze dich", href: "https://www.linkedin.com/in/lukadosen", icon: "linkedin", variant: "secondary", trackingId: "linkedin" },
  ] satisfies LandingLink[],
  notFound: {
    eyebrow: "Seite nicht gefunden",
    title: { lines: ["Nicht jedes Projekt läuft"], accent: "nach Plan." },
    cta: "Zur Startseite",
  },
  footer: {
    owner: "The Luka Dosen Labs",
    legal: { label: "Impressum & Datenschutz", href: "/legal" },
  },
};

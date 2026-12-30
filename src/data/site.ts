/** Coordonnées et textes communs. Tout ce qui change souvent se trouve dans src/data. */
export const SITE = {
  name: "Maisons Fritz",
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  phoneLabel: "+242 06 593 43 79",
  phone: "+242065934379",
  whatsapp: "242065934379",
  /** Adresse des annonces. Vide = bouton masqué (congotoit.com ne répondait pas le 30/12/2026). */
  congotoit: "" as string,
  email: "contact@maisonfritz.com",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: "/construction", label: "Construction" },
  { href: "/renovation", label: "Rénovation" },
  { href: "/metiers", label: "Métiers" },
  { href: "/vefa", label: "VEFA" },
  { href: "/agence-immobiliere", label: "Agence immobilière" },
  { href: "/realisations", label: "Avant / après" },
  { href: "/galerie", label: "Galerie" },
  { href: "/equipe", label: "Équipe" },
  { href: "/conseils", label: "Conseils" },
];

export const PROJECT_TYPES = [
  "Construction d'une maison",
  "Construction d'un immeuble",
  "Rénovation",
  "Travaux ponctuels",
  "Achat sur plan (VEFA)",
  "Gestion immobilière",
];

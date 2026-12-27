export type Photo = { src: string; title: string; text: string; tall?: boolean };

/** Photos réelles, prises sur place. */
export const SITE_PHOTOS: Photo[] = [
  { src: "/photos/salon-actuel.jpg", title: "Salon à rénover", text: "Saignées rebouchées, plafond et peinture à reprendre.", tall: true },
  { src: "/photos/couloir-actuel.jpg", title: "Couloir à rénover", text: "Encadrements de portes en cours de reprise.", tall: true },
  { src: "/photos/terrain.jpg", title: "Terrain à bâtir", text: "Le point de départ du projet de villa." },
];

/** Images de synthèse uniquement : ne jamais les mélanger aux photos de chantier. */
export const PROJECT_IMAGES: Photo[] = [
  { src: "/photos/salon-projet.jpg", title: "Salon", text: "Murs blancs, spots encastrés, sol effet marbre.", tall: true },
  { src: "/photos/couloir-projet.jpg", title: "Couloir", text: "Portes en bois, plinthes et éclairage neufs.", tall: true },
  { src: "/photos/projet-villa.jpg", title: "Villa de plain-pied", text: "Terrasse couverte, clôture et portail." },
];

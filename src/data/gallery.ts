export type Photo = { src: string; title: string; text: string; tall?: boolean };

/** Chantiers en cours : photos réelles, seulement éclaircies et recadrées. */
export const WORK_PHOTOS: Photo[] = [
  { src: "/photos/chantier-enduit.webp", title: "Enduit à la main", text: "Le mortier est projeté à la truelle, puis dressé.", tall: true },
  { src: "/photos/chantier-facade.webp", title: "Façade en cours", text: "Les encadrements de fenêtres sont posés avant la fin de l'enduit.", tall: true },
  { src: "/photos/chantier-echafaudage.webp", title: "Grand mur enduit", text: "Fenêtres posées, échafaudage sur toute la longueur.", tall: true },
  { src: "/photos/chantier-soir.webp", title: "Fin de journée sur le chantier", text: "Mur enduit, avant les menuiseries et la peinture.", tall: true },
];

/** Photos réelles, prises sur place. */
export const SITE_PHOTOS: Photo[] = [
  { src: "/photos/salon-actuel.webp", title: "Salon à rénover", text: "Saignées rebouchées, plafond et peinture à reprendre.", tall: true },
  { src: "/photos/couloir-actuel.webp", title: "Couloir à rénover", text: "Encadrements de portes en cours de reprise.", tall: true },
  { src: "/photos/terrain.webp", title: "Terrain à bâtir", text: "Le point de départ du projet de villa." },
];

/** Images de synthèse uniquement : ne jamais les mélanger aux photos de chantier. */
export const PROJECT_IMAGES: Photo[] = [
  { src: "/photos/salon-projet.webp", title: "Salon", text: "Murs blancs, spots encastrés, sol effet marbre.", tall: true },
  { src: "/photos/couloir-projet.webp", title: "Couloir", text: "Portes en bois, plinthes et éclairage neufs.", tall: true },
  { src: "/photos/projet-villa.webp", title: "Villa de plain-pied", text: "Terrasse couverte, clôture et portail." },
];

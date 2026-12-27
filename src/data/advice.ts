export type Video = { title: string; youtubeId: string; summary: string };

/** Ajouter ici les vidéos : youtubeId est la fin du lien YouTube (après v=). */
export const VIDEOS: Video[] = [];

export const VIDEO_TOPICS = [
  "Lire un devis ligne par ligne",
  "Reconnaître une fissure à surveiller",
  "Les étapes d'une dalle bien coulée",
  "Suivre son chantier depuis l'étranger",
];

export const TIPS = [
  { title: "Vérifier le terrain avant tout", text: ["Demandez les documents de propriété et faites-les contrôler par un notaire et par les services fonciers avant de payer.", "Allez sur place après une forte pluie. L'eau qui stagne annonce des fondations et un drainage plus coûteux."] },
  { title: "Préparer sa demande de devis", text: ["Notez la ville, la surface, le nombre de pièces et la date souhaitée. Joignez les plans si vous en avez, sinon un croquis suffit pour démarrer.", "Un bon devis sépare la main-d'œuvre, les matériaux et les quantités. Vous pouvez ainsi comparer deux entreprises ligne par ligne."] },
  { title: "Construire près de la mer", text: ["À Pointe-Noire, l'air salin attaque le fer. Les armatures doivent être bien enrobées de béton et les pièces métalliques protégées avant peinture.", "Pour les fenêtres et les garde-corps, l'aluminium résiste mieux que l'acier ordinaire."] },
  { title: "Choisir la bonne période", text: ["La grande saison sèche, de juin à septembre environ, facilite les fouilles et les fondations.", "Un chantier peut avancer pendant les pluies si le toit est posé avant. L'ordre des travaux se décide donc en fonction du calendrier."] },
  { title: "Payer au bon moment", text: ["Liez chaque versement à une étape terminée et visible : fondations, murs, toit, finitions.", "Gardez les reçus et des photos datées de chaque étape."] },
];

export const FAQ = [
  { q: "Intervenez-vous pour de petits travaux ?", a: "Oui. Une fuite, une peinture, une clôture ou un tableau électrique : décrivez le besoin et envoyez une photo sur WhatsApp." },
  { q: "Je n'ai pas encore de plans. Pouvez-vous m'aider ?", a: "Oui. Nous partons de vos besoins, de votre terrain et de votre budget pour définir le projet avant le chiffrage." },
  { q: "Combien coûte une construction ?", a: "Le prix dépend du terrain, de la surface, de la structure et des finitions. Nous préférons chiffrer votre projet précisément plutôt que d'annoncer un prix au mètre carré trompeur." },
  { q: "J'habite à l'étranger. Comment suivre mon chantier ?", a: "Vous recevez chaque semaine un point d'avancement avec des photos, et vous échangez avec nous sur WhatsApp." },
  { q: "Dans quelles villes travaillez-vous ?", a: "Principalement à Pointe-Noire et à Brazzaville. Pour une autre ville du Congo, indiquez-la dans votre demande et nous vous dirons si nous pouvons intervenir." },
];

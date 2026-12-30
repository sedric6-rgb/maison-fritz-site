export type Member = { name: string; role: string; does: string; photo?: string };

/** Pour ajouter une photo : la déposer dans public/photos puis renseigner photo: "/photos/nom.webp". */
export const TEAM: Member[] = [
  { name: "Nzousi", role: "Chef d'équipe", does: "Organise le chantier au quotidien, répartit les ouvriers et suit l'avancement.", photo: "/photos/nzousi.webp" },
  { name: "Ntsimba", role: "Responsable technique", does: "Contrôle les plans, la structure, l'électricité et la plomberie avant chaque étape suivante.", photo: "/photos/ntsimba.webp" },
  { name: "Sylvain", role: "Chef ferrailleur", does: "Prépare et pose les armatures en acier des fondations, des poteaux, des poutres et des dalles.", photo: "/photos/sylvain.webp" },
  { name: "Achille", role: "Chef peintre", does: "Prépare les murs et les façades, conseille sur les couleurs et dirige les travaux de peinture." },
  { name: "Bifalda", role: "Peintre", does: "Applique les enduits et les peintures, à l'intérieur comme en façade, dans l'équipe d'Achille.", photo: "/photos/bifalda.webp" },
  { name: "Nephly Mavinga", role: "Responsable administrative", does: "Prépare les devis et les contrats, organise les rendez-vous et répond à vos questions sur votre dossier.", photo: "/photos/nephly-mavinga-2.webp" },
];

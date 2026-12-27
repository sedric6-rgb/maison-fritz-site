export type Member = { name: string; role: string; does: string; photo?: string };

/** Pour ajouter une photo : la déposer dans public/photos puis renseigner photo: "/photos/nom.jpg". */
export const TEAM: Member[] = [
  { name: "Nzousi", role: "Chef d'équipe", does: "Organise le chantier au quotidien, répartit les ouvriers et suit l'avancement." },
  { name: "Ntsimba", role: "Responsable technique", does: "Contrôle les plans, la structure, l'électricité et la plomberie avant chaque étape suivante." },
  { name: "Bifalda", role: "Responsable finition", does: "Suit le carrelage, la peinture, les plafonds et les menuiseries jusqu'à la remise des clés." },
  { name: "Nephly Mavinga", role: "Responsable administrative", does: "Prépare les devis et les contrats, organise les rendez-vous et répond à vos questions sur votre dossier.", photo: "/photos/nephly-mavinga-2.jpg" },
];

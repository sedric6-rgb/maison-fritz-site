export type Trade = { name: string; short: string; tasks: string[] };
export type TradeGroup = { title: string; trades: Trade[] };

export const TRADE_GROUPS: TradeGroup[] = [
  {
    title: "Préparer et bâtir",
    trades: [
      { name: "Terrassement et réseaux", short: "Terrain prêt à construire", tasks: ["Débroussaillage et nivellement", "Fouilles et remblais", "Évacuation des eaux de pluie", "Raccordements et fosse septique"] },
      { name: "Maçonnerie", short: "Fondations, murs, clôtures", tasks: ["Fondations et soubassement", "Élévation des murs", "Clôtures et portails maçonnés", "Enduits intérieurs et extérieurs"] },
      { name: "Béton armé", short: "Poteaux, poutres, dalles", tasks: ["Ferraillage et coffrage", "Poteaux, poutres et chaînages", "Dalles et planchers", "Escaliers en béton"] },
      { name: "Charpente et couverture", short: "Un toit qui tient la pluie", tasks: ["Charpente bois ou métallique", "Pose de tôles ou de tuiles", "Gouttières et descentes", "Reprise de fuites"] },
    ],
  },
  {
    title: "Équiper",
    trades: [
      { name: "Plomberie", short: "Eau et sanitaires", tasks: ["Arrivées et évacuations d'eau", "Salles de bain et cuisines", "Réservoirs et surpresseurs", "Recherche et réparation de fuites"] },
      { name: "Électricité", short: "Une installation sûre", tasks: ["Tableau, prises et éclairage", "Mise à la terre", "Branchement d'un groupe électrogène", "Remise en état d'une vieille installation"] },
      { name: "Climatisation", short: "Pose et entretien", tasks: ["Choix de la puissance par pièce", "Pose des unités", "Évacuation des condensats", "Nettoyage et entretien"] },
      { name: "Étanchéité", short: "Terrasses et murs au sec", tasks: ["Toits-terrasses", "Salles d'eau", "Murs enterrés", "Traitement des remontées d'humidité"] },
    ],
  },
  {
    title: "Finir",
    trades: [
      { name: "Menuiserie", short: "Portes, fenêtres, placards", tasks: ["Portes et placards en bois", "Fenêtres et baies en aluminium", "Cuisines sur mesure", "Remplacement de menuiseries"] },
      { name: "Métallerie", short: "Portails, grilles, garde-corps", tasks: ["Portails et portillons", "Grilles de protection", "Garde-corps et rampes", "Traitement contre la rouille"] },
      { name: "Plafonds et cloisons", short: "Staff, plâtre, faux plafonds", tasks: ["Faux plafonds", "Cloisons légères", "Corniches et décor", "Isolation sous toiture"] },
      { name: "Carrelage et peinture", short: "La touche qui se voit", tasks: ["Sols et murs carrelés", "Peinture intérieure", "Ravalement de façade", "Terrasses et allées"] },
    ],
  },
];

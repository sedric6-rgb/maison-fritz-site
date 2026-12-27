export type Service = {
  slug: string; title: string; intro: string; project: string; description: string;
  included: { title: string; text: string }[];
  stepsTitle: string; steps: { title: string; text: string }[];
  note: { title: string; text: string };
};

export const SERVICES: Record<string, Service> = {
  construction: {
    slug: "construction", title: "Construire votre maison, du terrain aux clés", project: "Construction d'une maison",
    description: "Construction de maisons et d'immeubles au Congo, des fondations à la remise des clés.",
    intro: "Villa, duplex, logements à louer ou petit immeuble : une seule équipe coordonne tous les corps de métier et vous n'avez qu'un interlocuteur.",
    included: [
      { title: "Étude du projet", text: "Visite du terrain, besoins, budget et plans." },
      { title: "Gros œuvre", text: "Fondations, structure en béton armé, murs et toiture." },
      { title: "Équipements", text: "Eau, électricité, climatisation et menuiseries." },
      { title: "Finitions", text: "Plafonds, carrelage, peinture, cuisine et extérieurs." },
    ],
    stepsTitle: "Comment se déroule votre chantier",
    steps: [
      { title: "On se rencontre", text: "Sur le terrain, par téléphone, ou en visio si vous êtes à l'étranger." },
      { title: "Vous recevez un devis détaillé", text: "Chaque lot est chiffré séparément, avec un calendrier." },
      { title: "On construit", text: "Un point d'avancement avec photos vous parvient chaque semaine." },
      { title: "On contrôle et on vous remet les clés", text: "La maison est visitée pièce par pièce avec vous. Les réserves sont notées par écrit." },
    ],
    note: { title: "Vous vivez à l'étranger ?", text: "Votre chantier avance sans que vous ayez à prendre l'avion : photos chaque semaine, appels vidéo depuis le site et validation des étapes à distance." },
  },
  vefa: {
    slug: "vefa", title: "Acheter sur plan, emménager dans du neuf", project: "Achat sur plan (VEFA)",
    description: "Vente en l'état futur d'achèvement (VEFA) au Congo : achetez votre maison sur plan.",
    intro: "Avec la VEFA, la vente en l'état futur d'achèvement, vous choisissez votre maison sur plan et vous la payez par étapes pendant sa construction.",
    included: [
      { title: "Des modèles déjà étudiés", text: "Les plans sont conçus par notre bureau d'études." },
      { title: "Un paiement échelonné", text: "Le calendrier des versements est écrit dans le contrat avant la signature." },
      { title: "Un suivi chaque semaine", text: "Photos et point d'avancement jusqu'à la livraison." },
      { title: "Un contrôle à la livraison", text: "Un expert externe est présent à la remise des clés." },
    ],
    stepsTitle: "De la réservation à la remise des clés",
    steps: [
      { title: "Vous choisissez", text: "Un modèle, un emplacement et un niveau de finition." },
      { title: "Vous réservez", text: "Le contrat fixe le prix, la description de la maison, le délai et les versements." },
      { title: "Nous construisons", text: "Chaque versement correspond à une étape du chantier." },
      { title: "Vous réceptionnez", text: "La maison est vérifiée avec vous et avec l'expert avant la remise des clés." },
    ],
    note: { title: "Avant de signer", text: "Prenez le temps de lire le contrat et faites-le relire par votre notaire. Nous répondons à toutes ses questions." },
  },
  renovation: {
    slug: "renovation", title: "Redonner vie à une maison fatiguée", project: "Rénovation",
    description: "Rénovation de maisons, d'appartements et de locaux à Pointe-Noire et Brazzaville.",
    intro: "Une pièce, une toiture ou toute la maison : nous commençons par chercher la cause des dégâts, puis nous pilotons le chantier complet.",
    included: [
      { title: "Diagnostic sur place", text: "Fissures, humidité, toiture, électricité et plomberie." },
      { title: "Rénovation complète", text: "Remise en état, redistribution des pièces et finitions." },
      { title: "Agrandissement", text: "Pièce en plus, étage, terrasse ou dépendance." },
      { title: "Remise en état pour louer", text: "Un logement propre et sûr avant l'arrivée d'un locataire." },
    ],
    stepsTitle: "Un chantier de rénovation bien géré",
    steps: [
      { title: "On inspecte", text: "Avec vous ou avec la personne qui a les clés." },
      { title: "On classe les travaux", text: "Ce qui est urgent, ce qui est utile et ce qui peut attendre." },
      { title: "On rénove", text: "Les pièces habitées sont protégées et le chantier est nettoyé." },
      { title: "On compare avant et après", text: "Vous recevez les photos des deux états avec le bilan des travaux." },
    ],
    note: { title: "Une fuite ou un danger électrique ?", text: "Coupez l'eau ou le courant si vous pouvez le faire sans risque, puis envoyez-nous une photo sur WhatsApp." },
  },
  gestion: {
    slug: "gestion-immobiliere", title: "Votre bien loué, entretenu et suivi", project: "Gestion immobilière",
    description: "Gestion immobilière au Congo : location, entretien et suivi pour propriétaires sur place ou à l'étranger.",
    intro: "Nous construisons des maisons, nous savons donc aussi les entretenir. Confiez-nous votre logement, que vous soyez au Congo ou à l'étranger.",
    included: [
      { title: "Mise en location", text: "Annonce, visites et étude des dossiers." },
      { title: "Suivi des loyers", text: "Encaissement, reçus et relances." },
      { title: "État des lieux", text: "Constat écrit et photos à l'entrée et à la sortie." },
      { title: "Entretien et réparations", text: "Nos équipes interviennent après votre accord." },
    ],
    stepsTitle: "Comment nous confier votre bien",
    steps: [
      { title: "On visite le logement", text: "Nous relevons son état et les travaux à prévoir." },
      { title: "On fixe les conditions", text: "Loyer, missions et honoraires sont écrits dans un mandat." },
      { title: "On s'occupe du quotidien", text: "Locataire, loyers, entretien et petites réparations." },
      { title: "Vous gardez la main", text: "Vous recevez un compte rendu et vous validez les dépenses." },
    ],
    note: { title: "Des travaux avant de louer ?", text: "La même équipe peut remettre le logement en état, puis le gérer." },
  },
};

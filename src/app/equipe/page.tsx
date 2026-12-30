import type { Metadata } from "next";
import { Cta, PageHead, TeamList } from "@/components/Blocks";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = { title: "L'équipe", description: "Les responsables qui suivent votre chantier et votre dossier chez Maisons Fritz." };
export default function Page() {
  return (
    <>
      <PageHead title="L'équipe sur votre chantier" intro="Six responsables se partagent le suivi : l'organisation, la technique, le ferraillage, les finitions, la peinture et l'administratif. Vous savez toujours à qui parler." />
      <section className="band"><div className="wrap"><TeamList /></div></section>
      <section className="band grey"><div className="wrap split">
        <h2>Vous êtes du métier ?</h2>
        <div><p>Maçon, électricien, plombier, carreleur, peintre : présentez-vous avec votre spécialité, votre ville et quelques photos de vos travaux.</p>
          <a className="btn btn-dark" href={whatsappLink("Bonjour Maisons Fritz, je suis artisan et je souhaite travailler avec vous. Mon métier : ")} target="_blank" rel="noopener noreferrer">Proposer mes services</a></div>
      </div></section>
      <Cta />
    </>
  );
}

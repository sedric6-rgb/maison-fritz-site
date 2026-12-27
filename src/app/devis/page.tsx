import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { PageHead } from "@/components/Blocks";
import { PROJECT_TYPES, SITE } from "@/data/site";

export const metadata: Metadata = { title: "Devis et rendez-vous", description: "Demandez un devis ou un rendez-vous pour votre construction, rénovation ou travaux au Congo." };
export default async function Page({ searchParams }: { searchParams: Promise<{ projet?: string; type?: string }> }) {
  const q = await searchParams;
  return (
    <>
      <PageHead title="Devis et rendez-vous" intro="Remplissez l'essentiel. Votre demande s'ouvre dans WhatsApp, vous pouvez y ajouter des photos ou des plans." />
      <section className="band"><div className="wrap split top quote">
        <QuoteForm project={PROJECT_TYPES.find((p) => p === q.projet) || ""} mode={q.type === "rdv" ? "rdv" : "devis"} />
        <aside><h2>Vous préférez parler ?</h2><a className="big" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <h3>Pour un devis plus précis</h3><ul><li>Des photos du terrain ou des dégâts</li><li>Vos plans ou un croquis</li><li>La date à laquelle vous voulez commencer</li></ul></aside>
      </div></section>
    </>
  );
}

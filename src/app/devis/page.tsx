import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { PageHead } from "@/components/Blocks";
import { SITE } from "@/data/site";

export const metadata: Metadata = { title: "Devis et rendez-vous", description: "Demandez un devis ou un rendez-vous pour votre construction, rénovation ou travaux au Congo." };
export default function Page() {
  return (
    <>
      <PageHead title="Devis et rendez-vous" intro="Remplissez l'essentiel. Votre demande s'ouvre dans WhatsApp, vous pouvez y ajouter des photos ou des plans." />
      <section className="band"><div className="wrap split top quote">
        <Suspense fallback={<p>Chargement du formulaire…</p>}><QuoteForm /></Suspense>
        <aside><h2>Vous préférez parler ?</h2><a className="big" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <h3>Pour un devis plus précis</h3><ul><li>Des photos du terrain ou des dégâts</li><li>Vos plans ou un croquis</li><li>La date à laquelle vous voulez commencer</li></ul></aside>
      </div></section>
    </>
  );
}

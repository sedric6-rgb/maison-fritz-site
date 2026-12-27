import type { Metadata } from "next";
import Image from "next/image";
import { Cta, ExampleCompare, PageHead } from "@/components/Blocks";
import { BeforeAfter } from "@/components/BeforeAfter";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = { title: "Travaux réalisés, avant et après", description: "Nos chantiers de construction et de rénovation, photographiés avant et après les travaux." };
export default function Page() {
  return (
    <>
      <PageHead title="Travaux réalisés, avant et après" intro="Faites glisser la barre jaune pour passer d'un état à l'autre." />
      <section className="band"><div className="wrap">
        {PROJECTS.length ? <div className="projects">{PROJECTS.map((p) => (
          <article key={p.title}>
            <BeforeAfter label={p.title} before={<Image src={p.before} alt={`${p.title}, avant`} fill sizes="(max-width:900px) 100vw, 50vw" />} after={<Image src={p.after} alt={`${p.title}, après`} fill sizes="(max-width:900px) 100vw, 50vw" />} />
            <h2>{p.title}</h2><p>{p.place}. {p.work}</p>
          </article>))}</div>
        : <div className="split"><ExampleCompare /><div><h2>Les photos de nos chantiers arrivent</h2><p>Nous préparons les premières comparaisons. En attendant, demandez-nous sur WhatsApp des photos de travaux proches de votre projet.</p></div></div>}
      </div></section>
      <Cta title="Votre chantier pourrait être le prochain" project="Rénovation" />
    </>
  );
}
